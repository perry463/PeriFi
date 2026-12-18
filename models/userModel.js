
import pool from "../config/db.js";
import { randomBytes, randomInt, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";



const scryptAsync = promisify(scrypt);

function generateInternalWalletAddress(symbol, network, userId) {
  const networkName = String(network || "").toLowerCase();

  function randomCharacters(alphabet, length) {
    return Array.from(randomBytes(length))
      .map(byte => alphabet[byte % alphabet.length])
      .join("");
  }

  if (symbol === "USD") {
    return `PF-USD-${userId}-${randomUUID().slice(0, 8).toUpperCase()}`;
  }

  if (networkName.includes("bitcoin")) {
    const alphabet = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
    return `bc1q${randomCharacters(alphabet, 38)}`;
  }

  if (networkName.includes("ethereum")) {
    return `0x${randomBytes(20).toString("hex")}`;
  }

  if (networkName.includes("tron")) {
    const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
    return `T${randomCharacters(alphabet, 33)}`;
  }

  return `PF-${String(symbol).toUpperCase()}-${randomUUID().replace(/-/g, "").slice(0, 30)}`;
}




// Create a new user and their five wallets.

// Create a new user and their five wallets.

export async function createUser(fullName, email, passwordHash, existingClient = null) {
  const client = existingClient || await pool.connect();
  const ownsClient = !existingClient;

  try {
    // Only start a transaction if this function owns the connection.
    if (ownsClient) {
      await client.query("BEGIN");
    }

    const userResult = await client.query(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, created_at`,
      [fullName, email, passwordHash]
    );

    const user = userResult.rows[0];

    // Find all currently supported assets.
    const assetResult = await client.query(
      `SELECT id, symbol, network
       FROM assets
       WHERE is_active = TRUE`
    );

 // Keep one internal address per blockchain network.
const networkAddresses = new Map();

for (const asset of assetResult.rows) {
  let walletAddress;

  if (asset.symbol === "USD") {
    walletAddress = generateInternalWalletAddress(
      asset.symbol,
      asset.network,
      user.id
    );
  } else {
    if (!networkAddresses.has(asset.network)) {
      networkAddresses.set(
        asset.network,
        generateInternalWalletAddress(
          asset.symbol,
          asset.network,
          user.id
        )
      );
    }

    walletAddress = networkAddresses.get(asset.network);
  }

  await client.query(
    `INSERT INTO wallets (user_id, asset_id, wallet_address)
     VALUES ($1, $2, $3)`,
    [user.id, asset.id, walletAddress]
  );
}

    if (ownsClient) {
      await client.query("COMMIT");
    }

    return user;

  } catch (error) {
    if (ownsClient) {
      await client.query("ROLLBACK");
    }

    throw error;

  } finally {
    if (ownsClient) {
      client.release();
    }
  }
}

// Create a Google account and automatically generate its PeriFi wallets.
export async function createGoogleUser(fullName, email, googleId) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Reuse the existing wallet creation process.
    const user = await createUser(
      fullName,
      email,
      null,
      client
    );

    const result = await client.query(
      `UPDATE users
       SET google_id = $1,
           email_verified = TRUE
       WHERE id = $2
       RETURNING id, full_name, email, email_verified`,
      [googleId, user.id]
    );

    await client.query("COMMIT");

    return result.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Find a user by their Google account ID.
export async function findUserByGoogleId(googleId) {
  const result = await pool.query(
    `SELECT id, full_name, email, password_hash,
            email_verified, google_id
     FROM users
     WHERE google_id = $1`,
    [googleId]
  );

  return result.rows[0];
}


// Link a verified Google account to an existing PeriFi account.
export async function linkGoogleAccount(userId, googleId) {
  const result = await pool.query(
    `UPDATE users
     SET google_id = $1,
         email_verified = TRUE
     WHERE id = $2
       AND (google_id IS NULL OR google_id = $1)
     RETURNING id, full_name, email, email_verified, google_id`,
    [googleId, userId]
  );

  return result.rows[0];
}

// Find a user by email.
// Find a user by email.
export async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT
      id,
      full_name,
      email,
      password_hash,
      email_verified,
      google_id
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0];
}

// Find a user by their ID.
export async function findUserById(userId) {
  const result = await pool.query(
   `SELECT id, full_name, email, email_verified,
    created_at, theme_preference, display_currency,
    default_wallet_asset_id, hide_wallet_balances,
    wallet_created
FROM users
WHERE id = $1`,
    [userId]
  );

  return result.rows[0];
}

// Find a user's password details for secure password verification.
export async function findUserForPasswordChange(userId) {
  const result = await pool.query(
    `SELECT id, full_name, email, password_hash, email_verified
     FROM users
     WHERE id = $1`,
    [userId]
  );

  return result.rows[0];
}

// Update a user's profile information.
export async function updateUserProfile(userId, fullName, email) {
  const result = await pool.query(
    `UPDATE users
     SET full_name = $1,
         email = $2
     WHERE id = $3
     RETURNING id, full_name, email, email_verified, created_at`,
    [fullName, email, userId]
  );

  return result.rows[0];
}


// Update a user's password.
export async function updateUserPassword(userId, passwordHash) {
  const result = await pool.query(
    `UPDATE users
     SET password_hash = $1
     WHERE id = $2`,
    [passwordHash, userId]
  );

  return result.rowCount > 0;
}

// Update a user's theme preference.
export async function updateUserTheme(userId, theme) {
  const allowedThemes = ["dark", "light", "system"];

  if (!allowedThemes.includes(theme)) {
    throw new Error("Invalid theme preference.");
  }

  const result = await pool.query(
    `UPDATE users
     SET theme_preference = $1
     WHERE id = $2
     RETURNING theme_preference`,
    [theme, userId]
  );

  return result.rows[0];
}

// Update a user's display currency.
// Update a user's display currency.
export async function updateUserCurrency(userId, currency) {
  const allowedCurrencies = ["USD", "EUR", "GBP"];

  if (!allowedCurrencies.includes(currency)) {
    throw new Error("Invalid display currency.");
  }

  const result = await pool.query(
    `UPDATE users
     SET display_currency = $1
     WHERE id = $2
     RETURNING display_currency`,
    [currency, userId]
  );

  return result.rows[0];
}

// Get a user's available wallets.
export async function findUserWallets(userId) {
  const result = await pool.query(
    `SELECT
       a.id AS asset_id,
       a.symbol,
       a.name,
       a.network
     FROM wallets w
     JOIN assets a ON a.id = w.asset_id
     WHERE w.user_id = $1
       AND a.is_active = TRUE
     ORDER BY a.name ASC`,
    [userId]
  );

  return result.rows;
}

// Update a user's default wallet.
export async function updateUserDefaultWallet(userId, assetId) {
  const result = await pool.query(
    `UPDATE users
     SET default_wallet_asset_id = $1
     WHERE id = $2
       AND EXISTS (
         SELECT 1
         FROM wallets w
         JOIN assets a ON a.id = w.asset_id
         WHERE w.user_id = $2
           AND w.asset_id = $1
           AND a.is_active = TRUE
       )
     RETURNING default_wallet_asset_id`,
    [assetId, userId]
  );

  if (result.rowCount === 0) {
    throw new Error("Invalid default wallet.");
  }

  return result.rows[0];
}

export async function updateUserHideBalances(userId, hideBalances) {
  const result = await pool.query(
    `UPDATE users
     SET hide_wallet_balances = $1
     WHERE id = $2
     RETURNING hide_wallet_balances`,
    [hideBalances, userId]
  );

  return result.rows[0];
}

// Hash a transaction PIN securely.
async function hashTransactionPin(pin) {
  const salt = randomBytes(16).toString("hex");

  const hash = await scryptAsync(pin, salt, 64);

  return `scrypt:${salt}:${hash.toString("hex")}`;
}


async function verifyStoredScryptHash(storedValue, input) {
  const match = /^scrypt:([a-f0-9]{32}):([a-f0-9]{128})$/i.exec(
    storedValue || ""
  );

  if (!match) {
    throw new Error("Unable to verify your security credentials.");
  }

  const [, salt, storedHash] = match;

  const suppliedHash = await scryptAsync(input, salt, 64);
  const storedBuffer = Buffer.from(storedHash, "hex");

  return (
    storedBuffer.length === suppliedHash.length &&
    timingSafeEqual(storedBuffer, suppliedHash)
  );
}

// Check whether a user has created a transaction PIN.
export async function hasTransactionPin(userId) {
  const result = await pool.query(
    `SELECT transaction_pin_hash
     FROM users
     WHERE id = $1`,
    [userId]
  );

  return Boolean(result.rows[0]?.transaction_pin_hash);
}

// Create a user's transaction PIN.
export async function createTransactionPin(userId, pin) {
  if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
    throw new Error("PIN must contain exactly 6 digits.");
  }

  const pinHash = await hashTransactionPin(pin);

  const result = await pool.query(
    `UPDATE users
     SET transaction_pin_hash = $1,
         transaction_pin_failed_attempts = 0,
         transaction_pin_locked_until = NULL,
         transaction_pin_updated_at = CURRENT_TIMESTAMP
     WHERE id = $2
       AND transaction_pin_hash IS NULL
     RETURNING id`,
    [pinHash, userId]
  );

  if (result.rowCount === 0) {
    throw new Error("A transaction PIN already exists or user was not found.");
  }

  return true;
}

// Verify a user's transaction PIN.
export async function verifyTransactionPin(userId, pin) {
  if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
    throw new Error("Enter a valid 6-digit PIN.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT
         transaction_pin_hash,
         transaction_pin_failed_attempts,
         transaction_pin_locked_until
       FROM users
       WHERE id = $1
       FOR UPDATE`,
      [userId]
    );

    const user = result.rows[0];

    if (!user) {
      throw new Error("User not found.");
    }

    if (!user.transaction_pin_hash) {
      throw new Error("Transaction PIN has not been set.");
    }

    const lockedUntil = user.transaction_pin_locked_until;

    if (lockedUntil && new Date(lockedUntil).getTime() > Date.now()) {
      await client.query("COMMIT");

      return {
        valid: false,
        locked: true,
        attemptsRemaining: 0
      };
    }

    const isValid = await verifyStoredScryptHash(
      user.transaction_pin_hash,
      pin
    );

    if (isValid) {
      await client.query(
        `UPDATE users
         SET transaction_pin_failed_attempts = 0,
             transaction_pin_locked_until = NULL
         WHERE id = $1`,
        [userId]
      );

      await client.query("COMMIT");

      return {
        valid: true,
        locked: false,
        attemptsRemaining: 5
      };
    }

    const failedAttempts =
      (Number(user.transaction_pin_failed_attempts) || 0) + 1;

    const isLocked = failedAttempts >= 5;

    await client.query(
      `UPDATE users
       SET transaction_pin_failed_attempts = $1,
           transaction_pin_locked_until =
             CASE
               WHEN $2 THEN CURRENT_TIMESTAMP + INTERVAL '15 minutes'
               ELSE NULL
             END
       WHERE id = $3`,
      [failedAttempts, isLocked, userId]
    );

    await client.query("COMMIT");

    return {
      valid: false,
      locked: isLocked,
      attemptsRemaining: Math.max(0, 5 - failedAttempts)
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Change a user's transaction PIN.
export async function changeTransactionPin(userId, currentPin, newPin) {
  if (
    typeof currentPin !== "string" ||
    !/^\d{6}$/.test(currentPin) ||
    typeof newPin !== "string" ||
    !/^\d{6}$/.test(newPin)
  ) {
    throw new Error("Both PINs must contain exactly 6 digits.");
  }

  if (currentPin === newPin) {
    throw new Error("Your new PIN must be different from your current PIN.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT
         transaction_pin_hash,
         transaction_pin_failed_attempts,
         transaction_pin_locked_until
       FROM users
       WHERE id = $1
       FOR UPDATE`,
      [userId]
    );

    const user = result.rows[0];

    if (!user || !user.transaction_pin_hash) {
      throw new Error("Transaction PIN has not been set.");
    }

    if (
      user.transaction_pin_locked_until &&
      new Date(user.transaction_pin_locked_until).getTime() > Date.now()
    ) {
      await client.query("COMMIT");

      return {
        success: false,
        locked: true,
        attemptsRemaining: 0
      };
    }

    const isValid = await verifyStoredScryptHash(
      user.transaction_pin_hash,
      currentPin
    );

    if (!isValid) {
      const failedAttempts =
        (Number(user.transaction_pin_failed_attempts) || 0) + 1;

      const isLocked = failedAttempts >= 5;

      await client.query(
        `UPDATE users
         SET transaction_pin_failed_attempts = $1,
             transaction_pin_locked_until =
               CASE
                 WHEN $2 THEN CURRENT_TIMESTAMP + INTERVAL '15 minutes'
                 ELSE NULL
               END
         WHERE id = $3`,
        [failedAttempts, isLocked, userId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        locked: isLocked,
        attemptsRemaining: Math.max(0, 5 - failedAttempts)
      };
    }

    const newPinHash = await hashTransactionPin(newPin);

    await client.query(
      `UPDATE users
       SET transaction_pin_hash = $1,
           transaction_pin_failed_attempts = 0,
           transaction_pin_locked_until = NULL,
           transaction_pin_updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [newPinHash, userId]
    );

    await client.query("COMMIT");

    return {
      success: true,
      locked: false,
      attemptsRemaining: 5
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Generate and store a transaction PIN reset code.
export async function createTransactionPinResetCode(userId) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock the user row to prevent simultaneous reset requests.
    const userResult = await client.query(
      `SELECT id, email, full_name, email_verified
       FROM users
       WHERE id = $1
       FOR UPDATE`,
      [userId]
    );

    const user = userResult.rows[0];

    if (!user || !user.email_verified) {
      throw new Error("A verified email address is required.");
    }

    // Check the resend cooldown.
    const existingResult = await client.query(
      `SELECT last_sent_at
       FROM transaction_pin_resets
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    if (existingResult.rows.length > 0) {
      const lastSent = new Date(
        existingResult.rows[0].last_sent_at
      ).getTime();

      const elapsed = Date.now() - lastSent;

      if (elapsed < 60 * 1000) {
        throw new Error("Please wait before requesting another code.");
      }
    }

    // Generate a random six-digit code.
    const code = String(randomInt(100000, 1000000));

    // Hash the code before storing it.
    const salt = randomBytes(16).toString("hex");
    const hash = await scryptAsync(code, salt, 64);

    const codeHash = `scrypt:${salt}:${hash.toString("hex")}`;

    await client.query(
      `INSERT INTO transaction_pin_resets (
         user_id,
         code_hash,
         attempts,
         expires_at,
         last_sent_at
       )
       VALUES (
         $1,
         $2,
         0,
         CURRENT_TIMESTAMP + INTERVAL '10 minutes',
         CURRENT_TIMESTAMP
       )
       ON CONFLICT (user_id)
       DO UPDATE SET
         code_hash = EXCLUDED.code_hash,
         attempts = 0,
         expires_at = EXCLUDED.expires_at,
         last_sent_at = CURRENT_TIMESTAMP`,
      [userId, codeHash]
    );

    await client.query("COMMIT");

    return {
      code,
      email: user.email,
      fullName: user.full_name
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Delete a transaction PIN reset request.
export async function deleteTransactionPinReset(userId) {
  await pool.query(
    `DELETE FROM transaction_pin_resets
     WHERE user_id = $1`,
    [userId]
  );
}

// Verify an email reset code and reset the transaction PIN.
export async function resetTransactionPinWithCode(userId, code, newPin) {
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) {
    throw new Error("Enter a valid 6-digit verification code.");
  }

  if (typeof newPin !== "string" || !/^\d{6}$/.test(newPin)) {
    throw new Error("Your new PIN must contain exactly 6 digits.");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT code_hash, attempts, expires_at
       FROM transaction_pin_resets
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    const reset = result.rows[0];

    if (!reset) {
      await client.query("COMMIT");

      return {
        success: false,
        message: "No active reset request. Please request a new code."
      };
    }

    if (new Date(reset.expires_at).getTime() <= Date.now()) {
      await client.query(
        `DELETE FROM transaction_pin_resets
         WHERE user_id = $1`,
        [userId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        expired: true,
        message: "Your verification code has expired. Request a new one."
      };
    }

    if (Number(reset.attempts) >= 5) {
      await client.query(
        `DELETE FROM transaction_pin_resets
         WHERE user_id = $1`,
        [userId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        locked: true,
        message: "Too many incorrect attempts. Request a new code."
      };
    }

    const isValid = await verifyStoredScryptHash(
      reset.code_hash,
      code
    );

    if (!isValid) {
      const attempts = Number(reset.attempts) + 1;

      await client.query(
        `UPDATE transaction_pin_resets
         SET attempts = $1
         WHERE user_id = $2`,
        [attempts, userId]
      );

      if (attempts >= 5) {
        await client.query(
          `DELETE FROM transaction_pin_resets
           WHERE user_id = $1`,
          [userId]
        );
      }

      await client.query("COMMIT");

      return {
        success: false,
        locked: attempts >= 5,
        attemptsRemaining: Math.max(0, 5 - attempts),
        message: attempts >= 5
          ? "Too many incorrect attempts. Request a new code."
          : `Incorrect verification code. ${5 - attempts} attempts remaining.`
      };
    }

    const newPinHash = await hashTransactionPin(newPin);

    await client.query(
      `UPDATE users
       SET transaction_pin_hash = $1,
           transaction_pin_failed_attempts = 0,
           transaction_pin_locked_until = NULL,
           transaction_pin_updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [newPinHash, userId]
    );

    await client.query(
      `DELETE FROM transaction_pin_resets
       WHERE user_id = $1`,
      [userId]
    );

    await client.query("COMMIT");

    return {
      success: true,
      message: "Your transaction PIN has been reset successfully."
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}


// Export a user's account data.
export async function exportUserAccountData(userId) {
  const client = await pool.connect();

  try {
    const userResult = await client.query(
      `SELECT
         id,
         full_name,
         email,
         email_verified,
         created_at,
         theme_preference,
         display_currency,
         default_wallet_asset_id,
         hide_wallet_balances,
         wallet_created,
         deposit_notifications,
         withdrawal_notifications,
         transaction_notifications,
         security_notifications,
         price_notifications
       FROM users
       WHERE id = $1`,
      [userId]
    );

    const user = userResult.rows[0];

    if (!user) {
      throw new Error("Account not found.");
    }

    const walletsResult = await client.query(
      `SELECT
         w.id,
         w.wallet_address,
         w.balance,
         w.created_at,
         a.symbol,
         a.name AS asset_name,
         a.network,
         a.asset_type,
         a.decimal_places
       FROM wallets w
       JOIN assets a ON a.id = w.asset_id
       WHERE w.user_id = $1
       ORDER BY w.created_at ASC`,
      [userId]
    );

    const transactionsResult = await client.query(
      `SELECT
         t.id,
         t.transaction_type,
         t.amount,
         t.status,
         t.reference,
         t.description,
         t.recipient_address,
         t.created_at,
         a.symbol AS asset_symbol,
         a.name AS asset_name,
         a.network,
         w.wallet_address
       FROM transactions t
       JOIN wallets w ON w.id = t.wallet_id
       JOIN assets a ON a.id = w.asset_id
       WHERE w.user_id = $1
       ORDER BY t.created_at DESC`,
      [userId]
    );

    const notificationsResult = await client.query(
      `SELECT
         title,
         message,
         notification_type,
         reference,
         is_read,
         created_at
       FROM notifications
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const savedAddressesResult = await client.query(
      `SELECT
         label,
         wallet_address,
         asset_symbol,
         network,
         created_at
       FROM saved_wallet_addresses
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const portfolioResult = await client.query(
      `SELECT
         snapshot_hour,
         total_value_usd,
         created_at
       FROM portfolio_snapshots
       WHERE user_id = $1
       ORDER BY snapshot_hour DESC`,
      [userId]
    );

    return {
      export_information: {
        application: "PeriFi",
        export_date: new Date().toISOString(),
        format_version: 1
      },

      account: user,

      wallets: walletsResult.rows,

      transactions: transactionsResult.rows,

      notifications: notificationsResult.rows,

      saved_wallet_addresses: savedAddressesResult.rows,

      portfolio_snapshots: portfolioResult.rows
    };

  } finally {
    client.release();
  }
}


// Permanently delete a user's account and associated personal data.

export async function deleteUserAccount(userId) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock the account before performing any deletion work.
    const userResult = await client.query(
      `SELECT id
       FROM users
       WHERE id = $1
       FOR UPDATE`,
      [userId]
    );

    if (!userResult.rows.length) {
      throw new Error("Account not found.");
    }

    // Lock all wallets belonging to this account.
    const walletResult = await client.query(
      `SELECT id
       FROM wallets
       WHERE user_id = $1
       ORDER BY id
       FOR UPDATE`,
      [userId]
    );

    const walletIds = walletResult.rows.map(wallet => wallet.id);

    // Check balances using PostgreSQL's exact numeric comparison.
    const balanceResult = await client.query(
      `SELECT EXISTS (
         SELECT 1
         FROM wallets
         WHERE user_id = $1
           AND balance::numeric <> 0
       ) AS has_funds`,
      [userId]
    );

    if (balanceResult.rows[0].has_funds) {
      throw new Error(
        "Please withdraw or transfer your remaining wallet balances before deleting your account."
      );
    }

    // Find pending internal transfers involving this account.
    const pendingTransfers = await client.query(
      `SELECT DISTINCT
         LEFT(t.reference, LENGTH(t.reference) - 2) AS transfer_reference
       FROM transactions t
       JOIN wallets w ON w.id = t.wallet_id
       WHERE w.user_id = $1
         AND t.transaction_type = 'transfer'
         AND t.status = 'pending'
         AND (
           t.reference LIKE '%-S'
           OR t.reference LIKE '%-R'
         )`,
      [userId]
    );

    // Cancel both sides of every pending transfer.
    for (const transfer of pendingTransfers.rows) {
      await client.query(
        `UPDATE transactions
         SET status = 'cancelled',
             description = 'Transfer cancelled because an account was closed',
             recipient_address = NULL
         WHERE reference IN ($1, $2)
           AND status = 'pending'`,
        [
          `${transfer.transfer_reference}-S`,
          `${transfer.transfer_reference}-R`
        ]
      );
    }

    // Anonymize matching transfer records belonging to other users.
    // Preserve their wallet references, amounts and statuses.
    await client.query(
      `UPDATE transactions
       SET description = 'Transfer counterparty account closed',
           recipient_address = NULL
       WHERE reference IN (
         SELECT
           CASE
             WHEN t.reference LIKE '%-S'
               THEN LEFT(t.reference, LENGTH(t.reference) - 2) || '-R'
             WHEN t.reference LIKE '%-R'
               THEN LEFT(t.reference, LENGTH(t.reference) - 2) || '-S'
           END
         FROM transactions t
         WHERE t.wallet_id = ANY($1::int[])
           AND t.transaction_type = 'transfer'
           AND (
             t.reference LIKE '%-S'
             OR t.reference LIKE '%-R'
           )
       )
       AND wallet_id <> ALL($1::int[])`,
      [walletIds]
    );

    // Remove notifications belonging to this account.
    await client.query(
      `DELETE FROM notifications
       WHERE user_id = $1`,
      [userId]
    );

    // Remove email verification records.
    await client.query(
      `DELETE FROM email_verifications
       WHERE user_id = $1`,
      [userId]
    );

    // Remove active and expired sessions belonging to this account.
    await client.query(
      `DELETE FROM user_sessions
       WHERE sess ->> 'userId' = $1::text`,
      [userId]
    );

    // Preserve transaction history while detaching deleted wallets.
    await client.query(
      `UPDATE transactions
       SET wallet_id = NULL,
           description = 'Account closed',
           recipient_address = NULL
       WHERE wallet_id = ANY($1::int[])`,
      [walletIds]
    );

    // Delete the account.
    // Related records with ON DELETE CASCADE are removed automatically.
    await client.query(
      `DELETE FROM users
       WHERE id = $1`,
      [userId]
    );

    await client.query("COMMIT");

    return true;

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}
