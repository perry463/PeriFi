
import { HDKey } from "@scure/bip32";

import {
  mnemonicToSeedSync,
  validateMnemonic
} from "@scure/bip39";

import { wordlist } from "@scure/bip39/wordlists/english.js";

import {
  Transaction,
  p2wpkh,
  TEST_NETWORK
} from "@scure/btc-signer";

const BITCOIN_API = "https://blockstream.info/testnet4/api";
const DUST_LIMIT = 546n;

// Convert bytes into hexadecimal.
function bytesToHex(bytes) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Retrieve JSON from the Bitcoin provider.
async function fetchJson(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(
      `Bitcoin provider returned ${response.status}.`
    );
  }

  return response.json();
}

// Format satoshis as BTC.
function formatBTC(satoshis) {
  const value = BigInt(satoshis);

  const whole = value / 100000000n;

  const fraction = (value % 100000000n)
    .toString()
    .padStart(8, "0");

  return `${whole}.${fraction}`;
}

// Retrieve confirmed UTXOs and verify their actual output scripts.
export async function getBitcoinUtxos(address) {
  if (
    typeof address !== "string" ||
    !/^tb1[a-z0-9]{20,}$/i.test(address)
  ) {
    throw new Error("Invalid Bitcoin Testnet4 address.");
  }

  const utxos = await fetchJson(
    `${BITCOIN_API}/address/${encodeURIComponent(address)}/utxo`
  );

  if (!Array.isArray(utxos)) {
    throw new Error("Invalid Bitcoin UTXO response.");
  }

  const confirmedUTXOs = utxos.filter(
    (utxo) => utxo.status?.confirmed
  );

  const transactionCache = new Map();

  return Promise.all(
    confirmedUTXOs.map(async (utxo) => {
      if (
        !/^[a-fA-F0-9]{64}$/.test(utxo.txid) ||
        !Number.isInteger(utxo.vout) ||
        utxo.vout < 0
      ) {
        throw new Error("Invalid Bitcoin UTXO information.");
      }

      if (!transactionCache.has(utxo.txid)) {
        transactionCache.set(
          utxo.txid,
          fetchJson(`${BITCOIN_API}/tx/${utxo.txid}`)
        );
      }

      const transaction = await transactionCache.get(utxo.txid);

      const output = transaction.vout?.[utxo.vout];

      if (!output || !output.scriptpubkey) {
        throw new Error("Unable to verify Bitcoin output.");
      }

      if (BigInt(output.value) !== BigInt(utxo.value)) {
        throw new Error("Bitcoin output amount does not match.");
      }

      return {
        txid: utxo.txid,
        outputIndex: utxo.vout,
        amount: BigInt(utxo.value),
        scriptPubKey: output.scriptpubkey
      };
    })
  );
}

// Retrieve the recommended network fee rate.
export async function getBitcoinFeeRate() {
  const fees = await fetchJson(
    `${BITCOIN_API}/v1/fees/recommended`
  );

  const rate = Number(
    fees.halfHourFee ||
    fees.hourFee ||
    fees.fastestFee
  );

  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error("Unable to retrieve Bitcoin network fees.");
  }

  return Math.ceil(rate);
}

// Retrieve balance, UTXOs and network fees.
export async function getBitcoinSpendData(address) {
  const [utxos, feeRate] = await Promise.all([
    getBitcoinUtxos(address),
    getBitcoinFeeRate()
  ]);

  const balanceSats = utxos.reduce(
    (total, utxo) => total + utxo.amount,
    0n
  );

  return {
    utxos,
    balanceSats: balanceSats.toString(),
    balanceBTC: formatBTC(balanceSats),
    fees: {
      normal: feeRate
    }
  };
}

// Normalize and validate UTXO information.
function normalizeUtxo(utxo) {
  const amount = utxo.amount ?? utxo.value;

  const outputIndex =
    utxo.outputIndex ?? utxo.vout;

  if (
    !/^[a-fA-F0-9]{64}$/.test(utxo.txid) ||
    !Number.isInteger(Number(outputIndex)) ||
    Number(outputIndex) < 0 ||
    amount === undefined ||
    BigInt(amount) <= 0n ||
    typeof utxo.scriptPubKey !== "string" ||
    !/^[a-fA-F0-9]+$/.test(utxo.scriptPubKey)
  ) {
    throw new Error("Invalid Bitcoin UTXO data.");
  }

  return {
    txid: utxo.txid,
    outputIndex: Number(outputIndex),
    amount: BigInt(amount),
    scriptPubKey: utxo.scriptPubKey.toLowerCase()
  };
}

// Build and sign a Bitcoin Testnet4 transaction locally.
export function createBitcoinTransaction({
  mnemonic,
  utxos,
  recipient,
  amountSats,
  feeRate
}) {
  if (!validateMnemonic(mnemonic, wordlist)) {
    throw new Error("Invalid wallet recovery phrase.");
  }

  if (!Array.isArray(utxos) || utxos.length === 0) {
    throw new Error("No confirmed Bitcoin funds available to send.");
  }

  if (
    typeof recipient !== "string" ||
    !/^tb1[a-z0-9]{20,}$/i.test(recipient)
  ) {
    throw new Error("Invalid Bitcoin Testnet recipient address.");
  }

  const amount = BigInt(amountSats);
  const rate = Number(feeRate);

  if (amount <= 0n) {
    throw new Error("Enter a valid Bitcoin amount.");
  }

  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error("Invalid Bitcoin network fee rate.");
  }

  // Derive the wallet's Bitcoin signing key.
  const seed = mnemonicToSeedSync(mnemonic);

  const bitcoinAccount = HDKey
    .fromMasterSeed(seed)
    .derive("m/84'/1'/0'/0/0");

  const payment = p2wpkh(
    bitcoinAccount.publicKey,
    TEST_NETWORK
  );

  if (!bitcoinAccount.privateKey) {
    throw new Error("Unable to derive Bitcoin signing key.");
  }

  const expectedScript = bytesToHex(payment.script);

  // Verify every input belongs to this wallet.
  const sortedUTXOs = utxos
    .map(normalizeUtxo)
    .sort((a, b) => {
      if (a.amount > b.amount) return -1;
      if (a.amount < b.amount) return 1;
      return 0;
    });

  for (const utxo of sortedUTXOs) {
    if (utxo.scriptPubKey !== expectedScript) {
      throw new Error(
        "A Bitcoin input does not belong to this wallet."
      );
    }
  }

  // Select enough UTXOs to cover the amount and fee.
  const selectedUTXOs = [];

  let totalInput = 0n;
  let estimatedFee = 0n;

  for (const utxo of sortedUTXOs) {
    selectedUTXOs.push(utxo);
    totalInput += utxo.amount;

    const estimatedSize =
      12 + selectedUTXOs.length * 72 + 2 * 34;

    estimatedFee = BigInt(
      Math.ceil(estimatedSize * rate)
    );

    const remaining = totalInput - amount - estimatedFee;

    if (remaining >= DUST_LIMIT) {
      break;
    }

    if (totalInput >= amount + estimatedFee) {
      break;
    }
  }

  if (totalInput < amount + estimatedFee) {
    throw new Error(
      "Insufficient Bitcoin to cover the amount and network fee."
    );
  }

  // Construct the transaction.
  const transaction = new Transaction();

  for (const utxo of selectedUTXOs) {
    transaction.addInput({
      txid: utxo.txid,
      index: utxo.outputIndex,
      witnessUtxo: {
        amount: utxo.amount,
        script: payment.script
      }
    });
  }

  transaction.addOutputAddress(
    recipient,
    amount,
    TEST_NETWORK
  );

  const change = totalInput - amount - estimatedFee;

  if (change >= DUST_LIMIT) {
    transaction.addOutputAddress(
      payment.address,
      change,
      TEST_NETWORK
    );
  }

  // Sign locally in the browser.
  transaction.sign(bitcoinAccount);
  transaction.finalize();

  // Verify the finalized transaction fee.
  const actualFee = transaction.fee;

  const minimumFee = BigInt(
    Math.ceil(transaction.vsize * rate)
  );

  if (actualFee < minimumFee) {
    throw new Error(
      "Final transaction fee is below the required network fee."
    );
  }

  if (actualFee > minimumFee + DUST_LIMIT) {
    throw new Error(
      "Transaction fee is unexpectedly high. Please review it."
    );
  }

  return {
    rawTransaction: transaction.hex,
    transactionId: transaction.id,
    feeSats: actualFee.toString(),
    amountSats: amount.toString(),
    changeSats: (
      totalInput - amount - actualFee
    ).toString(),
    senderAddress: payment.address
  };
}

// Broadcast an already signed transaction.
export async function broadcastBitcoinTransaction(rawTransaction) {
  if (
    typeof rawTransaction !== "string" ||
    !/^[a-fA-F0-9]+$/.test(rawTransaction) ||
    rawTransaction.length < 100
  ) {
    throw new Error("Invalid signed Bitcoin transaction.");
  }

  const response = await fetch(`${BITCOIN_API}/tx`, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: rawTransaction,
    signal: AbortSignal.timeout(20000)
  });

  const result = await response.text();

  if (!response.ok) {
    throw new Error(
      `Bitcoin broadcast failed: ${result}`
    );
  }

  return {
    success: true,
    transactionId: result.trim()
  };
}
