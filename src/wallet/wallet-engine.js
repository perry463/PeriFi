
import { Wallet } from "ethers";
import { HDKey } from "@scure/bip32";

import {
  generateMnemonic,
  mnemonicToSeedSync,
  validateMnemonic
} from "@scure/bip39";

import { wordlist } from "@scure/bip39/wordlists/english.js";

import {
  p2wpkh,
  TEST_NETWORK
} from "@scure/btc-signer";

import { TronWeb } from "tronweb";

const DATABASE_NAME = "perifi-wallet";
const DATABASE_VERSION = 1;
const WALLET_STORE = "wallets";
const PASSWORD_ITERATIONS = 600000;

// Browser cryptography
function getCrypto() {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure browser cryptography is unavailable.");
  }

  return globalThis.crypto;
}

// Convert bytes to hexadecimal
function bytesToHex(bytes) {
  return Array.from(bytes)
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Convert hexadecimal to bytes
function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);

  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
  }

  return bytes;
}

// Derive a private key
function derivePrivateKey(root, path) {
  const account = root.derive(path);

  if (!account.privateKey) {
    throw new Error("Unable to derive wallet key.");
  }

  return bytesToHex(account.privateKey);
}

// Derive all wallet addresses
function deriveAddresses(mnemonic) {
  const cleanMnemonic = mnemonic.trim().toLowerCase();

  if (!validateMnemonic(cleanMnemonic, wordlist)) {
    throw new Error("Invalid recovery phrase.");
  }

  const seed = mnemonicToSeedSync(cleanMnemonic);
  const root = HDKey.fromMasterSeed(seed);

  // Ethereum
  const ethereumKey = derivePrivateKey(
    root,
    "m/44'/60'/0'/0/0"
  );

  const ethereumWallet = new Wallet(`0x${ethereumKey}`);

  // Bitcoin Testnet4
  const bitcoinAccount = root.derive(
    "m/84'/1'/0'/0/0"
  );

  if (!bitcoinAccount.publicKey) {
    throw new Error("Unable to derive Bitcoin address.");
  }

  const bitcoinPayment = p2wpkh(
    bitcoinAccount.publicKey,
    TEST_NETWORK
  );

  // TRON
  const tronKey = derivePrivateKey(
    root,
    "m/44'/195'/0'/0/0"
  );

  const tronAddress = TronWeb.address.fromPrivateKey(tronKey);

  if (!tronAddress) {
    throw new Error("Unable to derive TRON address.");
  }

  return {
    bitcoin: {
      address: bitcoinPayment.address,
      network: "Bitcoin Testnet4",
      symbol: "BTC"
    },

    ethereum: {
      address: ethereumWallet.address,
      network: "Ethereum Sepolia",
      symbol: "ETH"
    },

    ethereumUsdt: {
      address: ethereumWallet.address,
      network: "Ethereum Sepolia",
      symbol: "USDT"
    },

    tron: {
      address: tronAddress,
      network: "TRON Nile Testnet",
      symbol: "TRX"
    },

    tronUsdt: {
      address: tronAddress,
      network: "TRON Nile Testnet",
      symbol: "USDT"
    }
  };
}

// Derive signing keys locally from an unlocked wallet
export function getWalletSigningKeys(mnemonic) {
  if (!isValidRecoveryPhrase(mnemonic)) {
    throw new Error("Invalid wallet recovery phrase.");
  }

  const seed = mnemonicToSeedSync(
    mnemonic.trim().toLowerCase()
  );

  const root = HDKey.fromMasterSeed(seed);

  const bitcoinAccount = root.derive(
    "m/84'/1'/0'/0/0"
  );

  if (!bitcoinAccount.privateKey) {
    throw new Error("Unable to derive Bitcoin signing key.");
  }

  const bitcoinPayment = p2wpkh(
    bitcoinAccount.publicKey,
    TEST_NETWORK
  );

  const ethereumPrivateKey = derivePrivateKey(
    root,
    "m/44'/60'/0'/0/0"
  );

  const tronPrivateKey = derivePrivateKey(
    root,
    "m/44'/195'/0'/0/0"
  );

  return {
    bitcoin: {
      privateKey: bytesToHex(bitcoinAccount.privateKey),
      address: bitcoinPayment.address
    },

    ethereum: {
      privateKey: `0x${ethereumPrivateKey}`,
      address: new Wallet(`0x${ethereumPrivateKey}`).address
    },

    tron: {
      privateKey: tronPrivateKey,
      address: TronWeb.address.fromPrivateKey(tronPrivateKey)
    }
  };
}

// Create a new wallet
export function createWallet() {
  const mnemonic = generateMnemonic(wordlist, 128);

  return {
    mnemonic,
    addresses: deriveAddresses(mnemonic)
  };
}

// Restore a wallet
export function restoreWallet(mnemonic) {
  return {
    addresses: deriveAddresses(mnemonic)
  };
}

// Validate recovery phrase
export function isValidRecoveryPhrase(mnemonic) {
  return validateMnemonic(
    mnemonic.trim().toLowerCase(),
    wordlist
  );
}

// Get public wallet addresses
export function getWalletAddresses(mnemonic) {
  return deriveAddresses(mnemonic);
}

// Open local wallet storage
function openWalletDatabase() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error("Browser wallet storage is unavailable."));
      return;
    }

    const request = indexedDB.open(
      DATABASE_NAME,
      DATABASE_VERSION
    );

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(WALLET_STORE)) {
        database.createObjectStore(WALLET_STORE, {
          keyPath: "id"
        });
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      reject(new Error("Unable to open wallet storage."));
    };
  });
}

// Validate account ID
function validateAccountId(accountId) {
  if (
    accountId === undefined ||
    accountId === null ||
    String(accountId).trim() === ""
  ) {
    throw new Error("Your account could not be identified.");
  }

  return String(accountId);
}

// Bind encryption to wallet and account
function getEncryptionContext(walletId, accountId) {
  return new TextEncoder().encode(
    `${accountId}:${walletId}`
  );
}

// Create encryption key from password
async function createEncryptionKey(password, salt, iterations) {
  const cryptoAPI = getCrypto();

  const passwordKey = await cryptoAPI.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return cryptoAPI.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256"
    },
    passwordKey,
    {
      name: "AES-GCM",
      length: 256
    },
    false,
    ["encrypt", "decrypt"]
  );
}

// Encrypt recovery phrase
async function encryptRecoveryPhrase(
  mnemonic,
  password,
  walletId,
  accountId
) {
  const cryptoAPI = getCrypto();

  const salt = cryptoAPI.getRandomValues(
    new Uint8Array(16)
  );

  const iv = cryptoAPI.getRandomValues(
    new Uint8Array(12)
  );

  const key = await createEncryptionKey(
    password,
    salt,
    PASSWORD_ITERATIONS
  );

  const encrypted = await cryptoAPI.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData: getEncryptionContext(walletId, accountId)
    },
    key,
    new TextEncoder().encode(mnemonic)
  );

  return {
    salt: bytesToHex(salt),
    iv: bytesToHex(iv),
    ciphertext: bytesToHex(new Uint8Array(encrypted)),
    iterations: PASSWORD_ITERATIONS
  };
}

// Decrypt recovery phrase
async function decryptRecoveryPhrase(record, password) {
  try {
    const cryptoAPI = getCrypto();

    const key = await createEncryptionKey(
      password,
      hexToBytes(record.salt),
      record.iterations
    );

    const decrypted = await cryptoAPI.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: hexToBytes(record.iv),
        additionalData: getEncryptionContext(
          record.id,
          record.accountId
        )
      },
      key,
      hexToBytes(record.ciphertext)
    );

    return new TextDecoder().decode(decrypted);

  } catch {
    throw new Error(
      "Incorrect wallet password or damaged wallet data."
    );
  }
}

// Save encrypted wallet
export async function saveWallet(
  mnemonic,
  password,
  accountId
) {
  accountId = validateAccountId(accountId);

  if (!isValidRecoveryPhrase(mnemonic)) {
    throw new Error("Invalid recovery phrase.");
  }

  if (!password || password.length < 12) {
    throw new Error(
      "Your wallet password must contain at least 12 characters."
    );
  }

  const cryptoAPI = getCrypto();
  const walletId = cryptoAPI.randomUUID();

  const cleanMnemonic = mnemonic.trim().toLowerCase();
  const addresses = deriveAddresses(cleanMnemonic);

  const encryptedData = await encryptRecoveryPhrase(
    cleanMnemonic,
    password,
    walletId,
    accountId
  );

  const record = {
    id: walletId,
    accountId,
    addresses,
    createdAt: new Date().toISOString(),
    ...encryptedData
  };

  const database = await openWalletDatabase();

  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(
        WALLET_STORE,
        "readwrite"
      );

      transaction.objectStore(WALLET_STORE).put(record);

      transaction.oncomplete = resolve;

      transaction.onerror = () => {
        reject(new Error("Unable to save encrypted wallet."));
      };

      transaction.onabort = () => {
        reject(new Error("Wallet storage operation was cancelled."));
      };
    });

    return {
      id: walletId,
      accountId,
      addresses,
      createdAt: record.createdAt
    };

  } finally {
    database.close();
  }
}

// Retrieve a wallet record
async function getWalletRecord(walletId) {
  const database = await openWalletDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(
        WALLET_STORE,
        "readonly"
      );

      const request = transaction
        .objectStore(WALLET_STORE)
        .get(walletId);

      request.onsuccess = () => {
        resolve(request.result || null);
      };

      request.onerror = () => {
        reject(new Error("Unable to retrieve wallet."));
      };
    });

  } finally {
    database.close();
  }
}

// Unlock wallet
export async function unlockWallet(
  walletId,
  password,
  accountId
) {
  accountId = validateAccountId(accountId);

  const record = await getWalletRecord(walletId);

  if (!record || record.accountId !== accountId) {
    throw new Error("Wallet not found for this account.");
  }

  const mnemonic = await decryptRecoveryPhrase(
    record,
    password
  );

  if (!isValidRecoveryPhrase(mnemonic)) {
    throw new Error("Wallet recovery data is invalid.");
  }

  return {
    id: record.id,
    accountId: record.accountId,
    mnemonic,
    addresses: deriveAddresses(mnemonic)
  };
}

// List saved wallets
export async function getSavedWallets(accountId) {
  accountId = validateAccountId(accountId);

  const database = await openWalletDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(
        WALLET_STORE,
        "readonly"
      );

      const request = transaction
        .objectStore(WALLET_STORE)
        .getAll();

      request.onsuccess = () => {
        const wallets = request.result
          .filter(wallet => wallet.accountId === accountId)
          .map(wallet => ({
            id: wallet.id,
            accountId: wallet.accountId,
            addresses: wallet.addresses,
            createdAt: wallet.createdAt
          }));

        resolve(wallets);
      };

      request.onerror = () => {
        reject(new Error("Unable to retrieve saved wallets."));
      };
    });

  } finally {
    database.close();
  }
}
