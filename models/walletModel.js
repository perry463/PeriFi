
import pool from "../config/db.js";
import { randomUUID } from "node:crypto";

function validateWalletAmount(amount, message) {
  const isValid =
    typeof amount === "string" &&
    /^(0|[1-9]\d{0,17})(\.\d{1,12})?$/.test(amount) &&
    /[1-9]/.test(amount);

  if (!isValid) {
    throw new Error(message);
  }
}

// Map notification types to their Settings preference columns.
const notificationPreferenceMap = {
  deposit_confirmed: "deposit_notifications",
  withdrawal_confirmed: "withdrawal_notifications",
  sale_completed: "transaction_notifications",
  swap_completed: "transaction_notifications",
  incoming_transfer: "transaction_notifications",
  transfer_rejected: "transaction_notifications",
  transfer_sent: "transaction_notifications"
};

// Create a notification only when its preference is enabled.
async function createWalletNotification(client, {
  userId,
  title,
  message,
  type,
  reference
}) {
  const preferenceColumn = notificationPreferenceMap[type];

  if (!preferenceColumn) {
    throw new Error(`No notification preference configured for: ${type}`);
  }

  const result = await client.query(
    `INSERT INTO notifications (
      user_id,
      title,
      message,
      notification_type,
      reference
    )
    SELECT $1, $2, $3, $4, $5
    WHERE EXISTS (
      SELECT 1
      FROM users
      WHERE id = $1
        AND ${preferenceColumn} = TRUE
    )
    RETURNING *`,
    [userId, title, message, type, reference]
  );

  return result.rows[0] || null;
}

// Get all wallets belonging to a user
export async function getUserWallets(userId) {
  const result = await pool.query(
    `SELECT
      wallets.id,
      wallets.user_id,
      wallets.asset_id,
      wallets.wallet_address,
      wallets.balance,
      assets.symbol,
      assets.name,
      assets.network,
      assets.asset_type,
      assets.decimal_places
    FROM wallets
    JOIN assets ON wallets.asset_id = assets.id
    WHERE wallets.user_id = $1
      AND assets.is_active = TRUE
    ORDER BY
      CASE
        WHEN assets.symbol = 'USD' THEN 1
        WHEN assets.symbol = 'BTC' THEN 2
        WHEN assets.symbol = 'ETH' THEN 3
        WHEN assets.symbol = 'USDT' THEN 4
        ELSE 5
      END,
      assets.network`,
    [userId]
  );

  return result.rows;
}

// Get one wallet belonging to a specific user
export async function getUserWallet(userId, walletId) {
  const result = await pool.query(
    `SELECT
      wallets.id,
      wallets.user_id,
      wallets.balance,
      wallets.wallet_address,
      assets.symbol,
      assets.name,
      assets.network,
      assets.decimal_places
    FROM wallets
    JOIN assets ON wallets.asset_id = assets.id
    WHERE wallets.user_id = $1
      AND wallets.id = $2
      AND assets.is_active = TRUE`,
    [userId, walletId]
  );

  return result.rows[0] || null;
}

// Calculate USD cash balance
export async function getUserTotalBalance(userId) {
  const result = await pool.query(
    `SELECT COALESCE(SUM(wallets.balance), 0) AS total_balance
     FROM wallets
     JOIN assets ON wallets.asset_id = assets.id
     WHERE wallets.user_id = $1
       AND assets.symbol = 'USD'
       AND assets.is_active = TRUE`,
    [userId]
  );

  return result.rows[0].total_balance;
}

// Get recent transactions across all user wallets

export async function getUserTransactions(userId, limit = null) {
  const result = await pool.query(
    `SELECT
      transactions.id,
      transactions.transaction_type,
      transactions.amount,
      transactions.status,
      transactions.reference,
      transactions.description,
      transactions.recipient_address,
      transactions.created_at,
      assets.symbol,
      assets.network,
      wallets.wallet_address,
      other_wallet.wallet_address AS counterparty_wallet_address,
      other_user.full_name AS counterparty_name
    FROM transactions
    JOIN wallets ON transactions.wallet_id = wallets.id
    JOIN assets ON wallets.asset_id = assets.id
    LEFT JOIN wallets AS other_wallet
      ON other_wallet.wallet_address = transactions.recipient_address
    LEFT JOIN users AS other_user
      ON other_user.id = other_wallet.user_id
    WHERE wallets.user_id = $1
    ORDER BY transactions.created_at DESC
    LIMIT $2`,
    [userId, limit]
  );

  return result.rows;
}





export async function getUserAnalyticsTransactions(userId) {
  const result = await pool.query(
    `SELECT
      transactions.id,
      transactions.wallet_id,
      transactions.transaction_type,
      transactions.reference,
      transactions.amount,
      transactions.status,
      transactions.created_at,
      transactions.description,
      assets.symbol,
      assets.name AS asset_name,
      assets.network,
      assets.decimal_places
    FROM transactions
    JOIN wallets
      ON transactions.wallet_id = wallets.id
    JOIN assets
      ON wallets.asset_id = assets.id
    WHERE wallets.user_id = $1
      AND LOWER(transactions.status) = 'completed'
    ORDER BY transactions.created_at ASC`,
    [userId]
  );

  return result.rows;
}



// Add funds to a user's PeriFi wallet
export async function depositToWallet(userId, walletId, amount, paymentMethod) {
  const paymentMethods = {
    bank_transfer: "Bank Transfer",
    card: "Card Payment",
    crypto: "Crypto Deposit"
  };

  const methodName = paymentMethods[paymentMethod];

  if (!methodName) {
    throw new Error("Invalid deposit method.");
  }

  // Accept decimal amounts as strings to avoid JavaScript floating-point errors.
  if (
    typeof amount !== "string" ||
    !/^(0|[1-9]\d{0,17})(\.\d{1,12})?$/.test(amount)
  ) {
    throw new Error("Enter a valid deposit amount.");
  }

  const amountParts = amount.split(".");
  const amountDigits = (amountParts[0] + (amountParts[1] || "")).replace(/^0+/, "");

  if (!amountDigits || BigInt(amountDigits) === 0n) {
    throw new Error("Deposit amount must be greater than zero.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock the wallet so simultaneous deposits cannot conflict.
    const walletResult = await client.query(
      `SELECT
        wallets.id,
        wallets.balance,
        assets.symbol,
        assets.network,
        assets.decimal_places
      FROM wallets
      JOIN assets ON wallets.asset_id = assets.id
      WHERE wallets.id = $1
        AND wallets.user_id = $2
        AND assets.is_active = TRUE
      FOR UPDATE OF wallets`,
      [walletId, userId]
    );

    const wallet = walletResult.rows[0];

    if (!wallet) {
      throw new Error("Wallet not found.");
    }

    const decimalPlaces = Number(wallet.decimal_places);
    const enteredDecimals = amountParts[1]?.length || 0;

    if (enteredDecimals > decimalPlaces) {
      throw new Error(
        `This wallet supports a maximum of ${decimalPlaces} decimal places.`
      );
    }

    // Update the wallet balance using PostgreSQL numeric arithmetic.
    const balanceResult = await client.query(
      `UPDATE wallets
       SET balance = balance + $1::numeric
       WHERE id = $2
         AND user_id = $3
       RETURNING balance`,
      [amount, walletId, userId]
    );

    const reference = `PF-DEP-${randomUUID()}`;

    // Record the deposit.
    const transactionResult = await client.query(
      `INSERT INTO transactions (
        wallet_id,
        transaction_type,
        amount,
        status,
        reference,
        description
      )
      VALUES ($1, 'deposit', $2, 'completed', $3, $4)
      RETURNING id, transaction_type, amount, status, reference, description, created_at`,
      [
        walletId,
        amount,
        reference,
        `PeriFi deposit via ${methodName}.`
      ]
    );

    // Notify the user if deposit notifications are enabled.
await createWalletNotification(client, {
  userId,
  title: "Deposit confirmed",
  message: `Your deposit of ${amount} ${wallet.symbol} via ${methodName} has been confirmed.`,
  type: "deposit_confirmed",
  reference
});

    await client.query("COMMIT");

    return {
      walletId: wallet.id,
      symbol: wallet.symbol,
      network: wallet.network,
      balance: balanceResult.rows[0].balance,
      transaction: transactionResult.rows[0],
      paymentMethod
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}


// Transfer funds between two PeriFi users using wallet addresses.

// Create a pending transfer between two PeriFi users.
// No balances are changed until the recipient approves.

export async function transferToWallet(userId, walletId, recipientAddress, amount) {
  if (
    typeof amount !== "string" ||
    !/^(0|[1-9]\d{0,17})(\.\d{1,12})?$/.test(amount)
  ) {
    throw new Error("Enter a valid transfer amount.");
  }

  const amountParts = amount.split(".");
  const amountDigits = (
    amountParts[0] + (amountParts[1] || "")
  ).replace(/^0+/, "");

  if (!amountDigits || BigInt(amountDigits) === 0n) {
    throw new Error("Transfer amount must be greater than zero.");
  }

  if (
    typeof recipientAddress !== "string" ||
    !recipientAddress.trim() ||
    recipientAddress.length > 150
  ) {
    throw new Error("Enter a valid recipient wallet address.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Identify both account owners before acquiring locks.
    const accountLookup = await client.query(
      `SELECT
        sender_wallet.user_id AS sender_user_id,
        recipient_wallet.user_id AS recipient_user_id
       FROM wallets AS sender_wallet
       JOIN assets AS sender_asset
         ON sender_wallet.asset_id = sender_asset.id
       JOIN wallets AS recipient_wallet
         ON recipient_wallet.wallet_address = $3
       JOIN assets AS recipient_asset
         ON recipient_wallet.asset_id = recipient_asset.id
       WHERE sender_wallet.id = $1
         AND sender_wallet.user_id = $2
         AND sender_asset.is_active = TRUE
         AND recipient_asset.is_active = TRUE
         AND recipient_wallet.user_id <> sender_wallet.user_id
         AND sender_asset.symbol = recipient_asset.symbol
         AND sender_asset.network = recipient_asset.network
       LIMIT 1`,
      [walletId, userId, recipientAddress.trim()]
    );

    const accounts = accountLookup.rows[0];

    if (!accounts) {
      throw new Error(
        "No matching PeriFi wallet was found for this address and network."
      );
    }

    // Lock both accounts in a consistent order.
    const accountLocks = await client.query(
      `SELECT id
       FROM users
       WHERE id IN ($1, $2)
       ORDER BY id
       FOR UPDATE`,
      [
        accounts.sender_user_id,
        accounts.recipient_user_id
      ]
    );

    if (accountLocks.rows.length !== 2) {
      throw new Error("One of the accounts is no longer available.");
    }

    // Lock both wallets after locking their owners.
    const walletsResult = await client.query(
      `SELECT
        wallets.id,
        wallets.user_id,
        wallets.balance,
        wallets.wallet_address,
        users.full_name,
        assets.symbol,
        assets.network,
        assets.decimal_places
       FROM wallets
       JOIN assets ON wallets.asset_id = assets.id
       JOIN users ON wallets.user_id = users.id
       WHERE assets.is_active = TRUE
         AND (
           (
             wallets.id = $1
             AND wallets.user_id = $2
           )
           OR
           (
             wallets.wallet_address = $3
             AND wallets.user_id <> $2
             AND assets.symbol = (
               SELECT sender_asset.symbol
               FROM wallets AS sender_wallet
               JOIN assets AS sender_asset
                 ON sender_wallet.asset_id = sender_asset.id
               WHERE sender_wallet.id = $1
                 AND sender_wallet.user_id = $2
             )
             AND assets.network = (
               SELECT sender_asset.network
               FROM wallets AS sender_wallet
               JOIN assets AS sender_asset
                 ON sender_wallet.asset_id = sender_asset.id
               WHERE sender_wallet.id = $1
                 AND sender_wallet.user_id = $2
             )
           )
         )
       ORDER BY wallets.id
       FOR UPDATE OF wallets`,
      [walletId, userId, recipientAddress.trim()]
    );

    const sender = walletsResult.rows.find(
      wallet => String(wallet.id) === String(walletId)
    );

    const recipient = walletsResult.rows.find(
      wallet => String(wallet.user_id) !== String(userId)
    );

    if (!sender || !recipient) {
      throw new Error("One of the wallets is no longer available.");
    }

    if (String(sender.user_id) === String(recipient.user_id)) {
      throw new Error("You cannot send funds to your own wallet.");
    }

    const decimalPlaces = Number(sender.decimal_places);
    const enteredDecimals = amountParts[1]?.length || 0;

    if (enteredDecimals > decimalPlaces) {
      throw new Error(
        `This wallet supports a maximum of ${decimalPlaces} decimal places.`
      );
    }

    // Calculate available balance after other pending transfers.
    const availableResult = await client.query(
      `SELECT
        (
          $1::numeric -
          COALESCE(
            SUM(amount) FILTER (
              WHERE status = 'pending'
                AND reference LIKE '%-S'
            ),
            0
          )
        ) >= $2::numeric AS sufficient
       FROM transactions
       WHERE wallet_id = $3`,
      [sender.balance, amount, sender.id]
    );

    if (!availableResult.rows[0].sufficient) {
      throw new Error(
        "Insufficient available balance. Some funds are committed to pending transfers."
      );
    }

    const transferReference = `PF-TRF-${randomUUID()}`;

    // Create the sender's pending transaction.
    const sentTransaction = await client.query(
      `INSERT INTO transactions (
        wallet_id,
        transaction_type,
        amount,
        status,
        reference,
        description,
        recipient_address
      )
      VALUES ($1, 'transfer', $2, 'pending', $3, $4, $5)
      RETURNING id, wallet_id, transaction_type, amount,
                status, reference, description, created_at`,
      [
        sender.id,
        amount,
        `${transferReference}-S`,
        `Transfer request to ${recipient.wallet_address} (awaiting approval)`,
        recipient.wallet_address
      ]
    );

    // Create the recipient's incoming pending transaction.
    const receivedTransaction = await client.query(
      `INSERT INTO transactions (
        wallet_id,
        transaction_type,
        amount,
        status,
        reference,
        description,
        recipient_address
      )
      VALUES ($1, 'transfer', $2, 'pending', $3, $4, $5)
      RETURNING id, wallet_id, transaction_type, amount,
                status, reference, description, created_at`,
      [
        recipient.id,
        amount,
        `${transferReference}-R`,
        `Incoming transfer from ${sender.wallet_address} (awaiting approval)`,
        sender.wallet_address
      ]
    );

    // Notify the recipient about the incoming transfer.
    await createWalletNotification(client, {
      userId: recipient.user_id,
      title: "Incoming transfer",
      message: `${sender.full_name} sent you a transfer request of ${amount} ${sender.symbol} on ${sender.network}.`,
      type: "incoming_transfer",
      reference: transferReference
    });

    await client.query("COMMIT");

    return {
      reference: transferReference,
      amount,
      symbol: sender.symbol,
      network: sender.network,
      status: "pending",
      senderBalance: sender.balance,
      recipient: {
        walletAddress: recipient.wallet_address,
        userId: recipient.user_id,
        name: recipient.full_name
      },
      sentTransaction: sentTransaction.rows[0],
      receivedTransaction: receivedTransaction.rows[0]
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Get pending transfers waiting for this user to approve.
export async function getPendingIncomingTransfers(userId) {
  const result = await pool.query(
    `SELECT
      r.id,
      r.reference AS transaction_reference,
      r.amount,
      r.created_at,
      r.description,
      rw.wallet_address AS recipient_address,
      sw.wallet_address AS sender_address,
      su.full_name AS sender_name,
      a.symbol,
      a.network
    FROM transactions r
    JOIN wallets rw ON r.wallet_id = rw.id
    JOIN assets a ON rw.asset_id = a.id
    JOIN transactions s
      ON s.reference = LEFT(r.reference, LENGTH(r.reference) - 2) || '-S'
    JOIN wallets sw ON s.wallet_id = sw.id
    JOIN users su ON sw.user_id = su.id
    WHERE rw.user_id = $1
      AND r.reference LIKE '%-R'
      AND r.status = 'pending'
      AND s.status = 'pending'
    ORDER BY r.created_at ASC`,
    [userId]
  );

  return result.rows;
}


// Accept or reject an incoming transfer.

export async function respondToIncomingTransfer(
  userId,
  transactionReference,
  decision
) {
  if (
    typeof transactionReference !== "string" ||
    !transactionReference.endsWith("-R")
  ) {
    throw new Error("Invalid transfer request.");
  }

  if (!["accept", "reject"].includes(decision)) {
    throw new Error("Invalid transfer decision.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Find the transfer participants without locking transaction rows.
    const participantResult = await client.query(
      `SELECT
        r.wallet_id AS recipient_wallet_id,
        rw.user_id AS recipient_user_id,
        s.wallet_id AS sender_wallet_id,
        sw.user_id AS sender_user_id
       FROM transactions r
       JOIN wallets rw ON r.wallet_id = rw.id
       JOIN transactions s
         ON s.reference = LEFT(r.reference, LENGTH(r.reference) - 2) || '-S'
       JOIN wallets sw ON s.wallet_id = sw.id
       WHERE r.reference = $1
         AND r.reference LIKE '%-R'
         AND rw.user_id = $2
         AND r.status = 'pending'
         AND s.status = 'pending'
       LIMIT 1`,
      [transactionReference, userId]
    );

    const participants = participantResult.rows[0];

    if (!participants) {
      throw new Error(
        "This transfer request is no longer available."
      );
    }

    // Lock both account owners in a consistent order.
    const accountLocks = await client.query(
      `SELECT id
       FROM users
       WHERE id IN ($1, $2)
       ORDER BY id
       FOR UPDATE`,
      [
        participants.sender_user_id,
        participants.recipient_user_id
      ]
    );

    if (accountLocks.rows.length !== 2) {
      throw new Error(
        "One of the accounts involved in this transfer is no longer available."
      );
    }

    // Lock both wallets in a consistent order.
    const walletsResult = await client.query(
      `SELECT id, user_id, balance
       FROM wallets
       WHERE id IN ($1, $2)
       ORDER BY id
       FOR UPDATE`,
      [
        participants.sender_wallet_id,
        participants.recipient_wallet_id
      ]
    );

    const senderWallet = walletsResult.rows.find(
      wallet =>
        String(wallet.id) === String(participants.sender_wallet_id)
    );

    const recipientWallet = walletsResult.rows.find(
      wallet =>
        String(wallet.id) === String(participants.recipient_wallet_id)
    );

    if (!senderWallet || !recipientWallet) {
      throw new Error("The wallet for this transfer could not be found.");
    }

    // Lock and recheck both transaction records.
    const transferResult = await client.query(
      `SELECT
        r.id AS received_transaction_id,
        r.reference AS received_reference,
        r.amount,
        r.wallet_id AS recipient_wallet_id,
        rw.user_id AS recipient_user_id,
        rw.wallet_address AS recipient_address,

        s.id AS sent_transaction_id,
        s.wallet_id AS sender_wallet_id,
        sw.user_id AS sender_user_id,
        sw.wallet_address AS sender_address,

        a.symbol,
        a.network
       FROM transactions r
       JOIN wallets rw ON r.wallet_id = rw.id
       JOIN assets a ON rw.asset_id = a.id
       JOIN transactions s
         ON s.reference = LEFT(r.reference, LENGTH(r.reference) - 2) || '-S'
       JOIN wallets sw ON s.wallet_id = sw.id
       WHERE r.reference = $1
         AND r.reference LIKE '%-R'
         AND rw.user_id = $2
         AND r.status = 'pending'
         AND s.status = 'pending'
       FOR UPDATE OF r, s`,
      [transactionReference, userId]
    );

    const transfer = transferResult.rows[0];

    if (!transfer) {
      throw new Error(
        "This transfer request is no longer available."
      );
    }

    // Recipient rejected the transfer.
    if (decision === "reject") {
      await client.query(
        `UPDATE transactions
         SET status = 'rejected',
             description = 'Transfer request rejected by recipient'
         WHERE id IN ($1, $2)`,
        [
          transfer.received_transaction_id,
          transfer.sent_transaction_id
        ]
      );

      await createWalletNotification(client, {
        userId: transfer.sender_user_id,
        title: "Transfer rejected",
        message: `Your transfer request of ${transfer.amount} ${transfer.symbol} on ${transfer.network} was rejected by the recipient.`,
        type: "transfer_rejected",
        reference: transfer.received_reference.slice(0, -2)
      });

      await client.query("COMMIT");

      return {
        status: "rejected",
        amount: transfer.amount,
        symbol: transfer.symbol,
        network: transfer.network,
        senderAddress: transfer.sender_address,
        recipientAddress: transfer.recipient_address,
        reference: transfer.received_reference.slice(0, -2)
      };
    }

    // Check the sender's balance, excluding this request but
    // accounting for their other pending transfer requests.
    const availableResult = await client.query(
      `SELECT
        (
          $1::numeric -
          COALESCE(
            SUM(amount) FILTER (
              WHERE status = 'pending'
                AND reference LIKE '%-S'
                AND id <> $2
            ),
            0
          )
        ) >= $3::numeric AS sufficient
       FROM transactions
       WHERE wallet_id = $4`,
      [
        senderWallet.balance,
        transfer.sent_transaction_id,
        transfer.amount,
        senderWallet.id
      ]
    );

    if (!availableResult.rows[0].sufficient) {
      throw new Error(
        "The sender no longer has enough available balance to complete this transfer."
      );
    }

    // Move the balance only after recipient approval.
    const senderUpdate = await client.query(
      `UPDATE wallets
       SET balance = balance - $1
       WHERE id = $2
       RETURNING balance`,
      [transfer.amount, senderWallet.id]
    );

    const recipientUpdate = await client.query(
      `UPDATE wallets
       SET balance = balance + $1
       WHERE id = $2
       RETURNING balance`,
      [transfer.amount, recipientWallet.id]
    );

    // Mark both sides of the transfer as completed.
    await client.query(
      `UPDATE transactions
       SET status = 'completed',
           description = 'Transfer approved and completed'
       WHERE id IN ($1, $2)`,
      [
        transfer.received_transaction_id,
        transfer.sent_transaction_id
      ]
    );

    await createWalletNotification(client, {
      userId: transfer.sender_user_id,
      title: "Transfer completed",
      message: `Your transfer of ${transfer.amount} ${transfer.symbol} on ${transfer.network} was approved and completed.`,
      type: "transfer_sent",
      reference: transfer.received_reference.slice(0, -2)
    });

    await client.query("COMMIT");

    return {
      status: "completed",
      amount: transfer.amount,
      symbol: transfer.symbol,
      network: transfer.network,
      senderAddress: transfer.sender_address,
      recipientAddress: transfer.recipient_address,
      senderBalance: senderUpdate.rows[0].balance,
      recipientBalance: recipientUpdate.rows[0].balance
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}


export async function getOutgoingTransferStatus(userId, transactionReference) {
  if (
    typeof transactionReference !== "string" ||
    !transactionReference.endsWith("-S")
  ) {
    throw new Error("Invalid transfer reference.");
  }

  const result = await pool.query(
    `SELECT
       transactions.reference,
       transactions.status,
       transactions.amount,
       transactions.created_at,
       transactions.recipient_address,
       assets.symbol,
       assets.network
     FROM transactions
     JOIN wallets
       ON wallets.id = transactions.wallet_id
     JOIN assets
       ON assets.id = wallets.asset_id
     WHERE wallets.user_id = $1
       AND transactions.reference = $2
       AND transactions.transaction_type = 'transfer'
     LIMIT 1`,
    [userId, transactionReference]
  );

  if (result.rows.length === 0) {
    throw new Error("Transfer not found.");
  }

  return result.rows[0];
}

// Withdraw funds from a PeriFi USD wallet (simulation only).
export async function withdrawFromWallet(userId, walletId, amount) {
  if (
    typeof amount !== "string" ||
    !/^(0|[1-9]\d{0,17})(\.\d{1,12})?$/.test(amount)
  ) {
    throw new Error("Enter a valid withdrawal amount.");
  }

  const amountParts = amount.split(".");
  const amountDigits = (
    amountParts[0] + (amountParts[1] || "")
  ).replace(/^0+/, "");

  if (!amountDigits || BigInt(amountDigits) === 0n) {
    throw new Error("Withdrawal amount must be greater than zero.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Find and lock the user's USD wallet.
    const walletResult = await client.query(
      `SELECT
        wallets.id,
        wallets.balance,
        assets.symbol,
        assets.network,
        assets.decimal_places
      FROM wallets
      JOIN assets ON wallets.asset_id = assets.id
      WHERE wallets.id = $1
        AND wallets.user_id = $2
        AND assets.symbol = 'USD'
        AND assets.is_active = TRUE
      FOR UPDATE OF wallets`,
      [walletId, userId]
    );

    const wallet = walletResult.rows[0];

    if (!wallet) {
      throw new Error("USD wallet not found.");
    }

    const decimalPlaces = Number(wallet.decimal_places);
    const enteredDecimals = amountParts[1]?.length || 0;

    if (enteredDecimals > decimalPlaces) {
      throw new Error(
        `This wallet supports a maximum of ${decimalPlaces} decimal places.`
      );
    }

    // Account for funds already committed to pending transfers.
    const availableResult = await client.query(
      `SELECT
        (
          $1::numeric -
          COALESCE(
            SUM(amount) FILTER (
              WHERE status = 'pending'
                AND reference LIKE '%-S'
            ),
            0
          )
        ) >= $2::numeric AS sufficient
      FROM transactions
      WHERE wallet_id = $3`,
      [wallet.balance, amount, wallet.id]
    );

    if (!availableResult.rows[0].sufficient) {
      throw new Error("Insufficient available USD balance.");
    }

    // Deduct the withdrawal amount.
    const balanceResult = await client.query(
      `UPDATE wallets
       SET balance = balance - $1::numeric
       WHERE id = $2
         AND user_id = $3
       RETURNING balance`,
      [amount, wallet.id, userId]
    );

    const reference = `PF-WTH-${randomUUID()}`;

    // Record the simulated withdrawal.
    const transactionResult = await client.query(
      `INSERT INTO transactions (
        wallet_id,
        transaction_type,
        amount,
        status,
        reference,
        description
      )
      VALUES ($1, 'withdrawal', $2, 'completed', $3, $4)
      RETURNING id, transaction_type, amount,
                status, reference, description, created_at`,
      [
        wallet.id,
        amount,
        reference,
        "PeriFi USD withdrawal."
      ]
    );

      // Notify the user that the withdrawal was completed.
await createWalletNotification(client, {
  userId,
  title: "Withdrawal confirmed",
  message: `Your withdrawal of ${amount} ${wallet.symbol} has been completed.`,
  type: "withdrawal_confirmed",
  reference
});


    await client.query("COMMIT");

    return {
      walletId: wallet.id,
      symbol: wallet.symbol,
      balance: balanceResult.rows[0].balance,
      transaction: transactionResult.rows[0]
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}


export async function sellCryptoForUsd(userId, walletId, amount, marketPrice) {
 validateWalletAmount(amount, "Enter a valid sale amount.");

  if (!Number.isFinite(Number(marketPrice)) || Number(marketPrice) <= 0) {
    throw new Error("Unable to retrieve a valid market price.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock the selected crypto wallet and the user's USD wallet.
    const walletResult = await client.query(
      `SELECT
         w.id,
         w.user_id,
         w.balance,
         a.symbol,
         a.name,
         a.network,
         a.decimal_places
       FROM wallets w
       JOIN assets a ON a.id = w.asset_id
       WHERE w.user_id = $1
  AND a.is_active = TRUE
  AND (w.id = $2 OR a.symbol = 'USD')
       ORDER BY w.id
       FOR UPDATE OF w`,
      [userId, walletId]
    );

    const cryptoWallet = walletResult.rows.find(
      wallet => String(wallet.id) === String(walletId)
    );

    const usdWallet = walletResult.rows.find(
      wallet => wallet.symbol === "USD"
    );

    if (!cryptoWallet || cryptoWallet.symbol === "USD") {
      throw new Error("Crypto wallet not found.");
    }

    if (!usdWallet) {
      throw new Error("USD wallet not found.");
    }

    const decimals = Number(cryptoWallet.decimal_places);

    if (
      !Number.isInteger(decimals) ||
      decimals < 0 ||
      amount.split(".")[1]?.length > decimals
    ) {
      throw new Error(
        `This wallet supports a maximum of ${decimals} decimal places.`
      );
    }

    // Calculate the USD proceeds using PostgreSQL numeric arithmetic.
    const proceedsResult = await client.query(
      `SELECT ROUND(
         $1::numeric * $2::numeric,
         $3
       ) AS proceeds`,
      [amount, marketPrice, Number(usdWallet.decimal_places)]
    );

    const usdAmount = proceedsResult.rows[0].proceeds;

    if (Number(usdAmount) <= 0) {
      throw new Error("Sale amount is too small to process.");
    }

    // Make sure pending outgoing transfers are also accounted for.
    const availabilityResult = await client.query(
      `SELECT
         (
           w.balance - COALESCE(
             (
               SELECT SUM(t.amount)
               FROM transactions t
               WHERE t.wallet_id = w.id
                 AND t.transaction_type = 'transfer'
                 AND t.status = 'pending'
                 AND t.reference LIKE '%-S'
             ),
             0
           )
         ) >= $2::numeric AS sufficient
       FROM wallets w
       WHERE w.id = $1`,
      [cryptoWallet.id, amount]
    );

    if (!availabilityResult.rows[0]?.sufficient) {
      throw new Error("Insufficient available crypto balance.");
    }

    // Debit the crypto wallet and credit the USD wallet.
    await client.query(
      `UPDATE wallets
       SET balance = balance - $1::numeric
       WHERE id = $2`,
      [amount, cryptoWallet.id]
    );

    await client.query(
      `UPDATE wallets
       SET balance = balance + $1::numeric
       WHERE id = $2`,
      [usdAmount, usdWallet.id]
    );

    // Record both sides of the sale.
    const reference = `PF-SAL-${randomUUID().toUpperCase()}`;

    await client.query(
      `INSERT INTO transactions (
         wallet_id,
         transaction_type,
         amount,
         status,
         reference,
         description
       )
       VALUES ($1, 'sale', $2, 'completed', $3, $4)`,
      [
        cryptoWallet.id,
        amount,
        `${reference}-C`,
        `Sold ${amount} ${cryptoWallet.symbol} for ${usdAmount} USD.`
      ]
    );

    await client.query(
      `INSERT INTO transactions (
         wallet_id,
         transaction_type,
         amount,
         status,
         reference,
         description
       )
       VALUES ($1, 'sale', $2, 'completed', $3, $4)`,
      [
        usdWallet.id,
        usdAmount,
        `${reference}-U`,
        `Sale proceeds from ${amount} ${cryptoWallet.symbol}.`
      ]
    );

    // Retrieve the updated balances.
    const updatedBalances = await client.query(
      `SELECT id, balance
       FROM wallets
       WHERE id = ANY($1::int[])`,
      [[cryptoWallet.id, usdWallet.id]]
    );

    // Notify the user that the crypto sale was completed.
await createWalletNotification(client, {
  userId,
  title: "Crypto sale completed",
  message: `You sold ${amount} ${cryptoWallet.symbol} and received ${usdAmount} USD.`,
  type: "sale_completed",
  reference
});

    await client.query("COMMIT");

    return {
      reference,
      sold: {
        walletId: cryptoWallet.id,
        symbol: cryptoWallet.symbol,
        network: cryptoWallet.network,
        amount,
        balance: updatedBalances.rows.find(
          row => String(row.id) === String(cryptoWallet.id)
        ).balance
      },
      received: {
        walletId: usdWallet.id,
        symbol: "USD",
        amount: usdAmount,
        balance: updatedBalances.rows.find(
          row => String(row.id) === String(usdWallet.id)
        ).balance
      },
      marketPrice
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

export async function swapCrypto(
  userId,
  fromWalletId,
  toWalletId,
  amount,
  fromMarketPrice,
  toMarketPrice
) {
  validateWalletAmount(amount, "Enter a valid swap amount.");

  if (
    !Number.isFinite(Number(fromMarketPrice)) ||
    Number(fromMarketPrice) <= 0 ||
    !Number.isFinite(Number(toMarketPrice)) ||
    Number(toMarketPrice) <= 0
  ) {
    throw new Error("Unable to retrieve valid market prices.");
  }

  if (String(fromWalletId) === String(toWalletId)) {
    throw new Error("Select two different wallets to swap.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock both selected wallets in a consistent order.
    const walletResult = await client.query(
      `SELECT
         w.id,
         w.user_id,
         w.balance,
         a.symbol,
         a.name,
         a.network,
         a.decimal_places
       FROM wallets w
       JOIN assets a ON a.id = w.asset_id
       WHERE w.user_id = $1
         AND w.id IN ($2, $3)
         AND a.is_active = TRUE
       ORDER BY w.id
       FOR UPDATE OF w`,
      [userId, fromWalletId, toWalletId]
    );

    const fromWallet = walletResult.rows.find(
      wallet => String(wallet.id) === String(fromWalletId)
    );

    const toWallet = walletResult.rows.find(
      wallet => String(wallet.id) === String(toWalletId)
    );

    if (!fromWallet || !toWallet) {
      throw new Error("One or both selected wallets could not be found.");
    }

    // USD wallets are not supported in crypto swaps.
    if (
      fromWallet.symbol === "USD" ||
      toWallet.symbol === "USD"
    ) {
      throw new Error("Select two crypto wallets to swap.");
    }

    if (fromWallet.symbol === toWallet.symbol) {
      throw new Error("Select two different cryptocurrencies to swap.");
    }

    // Check the source wallet's decimal precision.
    const decimals = Number(fromWallet.decimal_places);
    const enteredDecimals = amount.split(".")[1]?.length || 0;

    if (
      !Number.isInteger(decimals) ||
      enteredDecimals > decimals
    ) {
      throw new Error(
        `This wallet supports a maximum of ${decimals} decimal places.`
      );
    }

    // Calculate the amount of cryptocurrency the user will receive.
    const receiveResult = await client.query(
      `SELECT ROUND(
         ($1::numeric * $2::numeric) / $3::numeric,
         $4
       ) AS receive_amount`,
      [
        amount,
        fromMarketPrice,
        toMarketPrice,
        Number(toWallet.decimal_places)
      ]
    );

    const receiveAmount = receiveResult.rows[0].receive_amount;

    if (Number(receiveAmount) <= 0) {
      throw new Error("Swap amount is too small to process.");
    }

    // Account for funds already committed to pending transfers.
    const availabilityResult = await client.query(
      `SELECT
         (
           w.balance - COALESCE(
             (
               SELECT SUM(t.amount)
               FROM transactions t
               WHERE t.wallet_id = w.id
                 AND t.transaction_type = 'transfer'
                 AND t.status = 'pending'
                 AND t.reference LIKE '%-S'
             ),
             0
           )
         ) >= $2::numeric AS sufficient
       FROM wallets w
       WHERE w.id = $1`,
      [fromWallet.id, amount]
    );

    if (!availabilityResult.rows[0]?.sufficient) {
      throw new Error("Insufficient available balance for this swap.");
    }

    // Debit the source wallet.
    await client.query(
      `UPDATE wallets
       SET balance = balance - $1::numeric
       WHERE id = $2`,
      [amount, fromWallet.id]
    );

    // Credit the destination wallet.
    await client.query(
      `UPDATE wallets
       SET balance = balance + $1::numeric
       WHERE id = $2`,
      [receiveAmount, toWallet.id]
    );

    const reference = `PF-SWP-${randomUUID().toUpperCase()}`;

    // Record the outgoing side of the swap.
    await client.query(
      `INSERT INTO transactions (
         wallet_id,
         transaction_type,
         amount,
         status,
         reference,
         description
       )
       VALUES ($1, 'sale', $2, 'completed', $3, $4)`,
      [
        fromWallet.id,
        amount,
        `${reference}-S`,
        `Swapped ${amount} ${fromWallet.symbol} for ${receiveAmount} ${toWallet.symbol}.`
      ]
    );

    // Record the incoming side of the swap.
    await client.query(
      `INSERT INTO transactions (
         wallet_id,
         transaction_type,
         amount,
         status,
         reference,
         description
       )
       VALUES ($1, 'purchase', $2, 'completed', $3, $4)`,
      [
        toWallet.id,
        receiveAmount,
        `${reference}-R`,
        `Received ${receiveAmount} ${toWallet.symbol} from swapping ${amount} ${fromWallet.symbol}.`
      ]
    );

    // Retrieve both updated wallet balances.
    const updatedBalances = await client.query(
      `SELECT id, balance
       FROM wallets
       WHERE id IN ($1, $2)`,
      [fromWallet.id, toWallet.id]
    );

    const fromBalance = updatedBalances.rows.find(
      wallet => String(wallet.id) === String(fromWallet.id)
    );

    const toBalance = updatedBalances.rows.find(
      wallet => String(wallet.id) === String(toWallet.id)
    );

    // Notify the user that the swap was completed.
await createWalletNotification(client, {
  userId,
  title: "Swap completed",
  message: `You swapped ${amount} ${fromWallet.symbol} for ${receiveAmount} ${toWallet.symbol}.`,
  type: "swap_completed",
  reference
});

    await client.query("COMMIT");

    return {
      reference,

      sent: {
        walletId: fromWallet.id,
        symbol: fromWallet.symbol,
        network: fromWallet.network,
        amount,
        balance: fromBalance.balance
      },

      received: {
        walletId: toWallet.id,
        symbol: toWallet.symbol,
        network: toWallet.network,
        amount: receiveAmount,
        balance: toBalance.balance
      },

      fromMarketPrice,
      toMarketPrice
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}
