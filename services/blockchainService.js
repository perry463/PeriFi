
import { createHash } from "crypto";

const BITCOIN_API =
  "https://mempool.space/testnet4/api";

const ETHEREUM_RPC =
  "https://ethereum-sepolia-rpc.blockreq.com/v1/rpc/public";

const TRON_API =
  "https://nile.trongrid.io";

// Testnet USDT contracts
const ETHEREUM_USDT_CONTRACT =
  "0xaa8e23fb1079ea71e0a56f48a2aa51851d8433d0";

const TRON_USDT_CONTRACT =
  "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf";

const BASE58_ALPHABET =
  "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(`Blockchain provider returned ${response.status}.`);
  }

  return response.json();
}

function formatUnits(value, decimals) {
  const amount = BigInt(value);
  const divisor = 10n ** BigInt(decimals);

  const whole = amount / divisor;
  const remainder = amount % divisor;

  const fraction = remainder
    .toString()
    .padStart(decimals, "0")
    .replace(/0+$/, "");

  return fraction ? `${whole}.${fraction}` : whole.toString();
}

function validateAddresses(addresses = {}) {
  const bitcoin = addresses.bitcoin || "";
  const ethereum = addresses.ethereum || "";
  const tron = addresses.tron || "";

  if (bitcoin && !/^tb1[a-z0-9]{20,}$/i.test(bitcoin)) {
    throw new Error("Invalid Bitcoin testnet address.");
  }

  if (ethereum && !/^0x[a-fA-F0-9]{40}$/.test(ethereum)) {
    throw new Error("Invalid Ethereum address.");
  }

  if (tron && !/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(tron)) {
    throw new Error("Invalid TRON address.");
  }

  return { bitcoin, ethereum, tron };
}

// Convert a TRON Base58 address into its hexadecimal form.
function tronAddressToHex(address) {
  let number = 0n;

  for (const character of address) {
    const value = BASE58_ALPHABET.indexOf(character);

    if (value === -1) {
      throw new Error("Invalid TRON address.");
    }

    number = number * 58n + BigInt(value);
  }

  let hex = number.toString(16);

  if (hex.length % 2 !== 0) {
    hex = `0${hex}`;
  }

  let bytes = Buffer.from(hex, "hex");

  for (const character of address) {
    if (character !== "1") break;

    bytes = Buffer.concat([
      Buffer.from([0]),
      bytes
    ]);
  }

  if (bytes.length !== 25) {
    throw new Error("Invalid TRON address length.");
  }

  const addressBytes = bytes.subarray(0, 21);
  const checksum = bytes.subarray(21);

  const firstHash = createHash("sha256")
    .update(addressBytes)
    .digest();

  const secondHash = createHash("sha256")
    .update(firstHash)
    .digest();

  if (!checksum.equals(secondHash.subarray(0, 4))) {
    throw new Error("Invalid TRON address checksum.");
  }

  return addressBytes.toString("hex");
}

async function getBitcoinBalance(address) {
  const data = await fetchJson(
    `${BITCOIN_API}/address/${encodeURIComponent(address)}`
  );

  const confirmed =
    data.chain_stats.funded_txo_sum -
    data.chain_stats.spent_txo_sum;

  const unconfirmed =
    data.mempool_stats.funded_txo_sum -
    data.mempool_stats.spent_txo_sum;

  const satoshis = confirmed + unconfirmed;

  return {
    balance: formatUnits(satoshis, 8),
    symbol: "BTC",
    network: "Bitcoin Testnet4"
  };
}

async function getEthereumBalance(address) {
  const data = await fetchJson(ETHEREUM_RPC, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "eth_getBalance",
      params: [address, "latest"],
      id: 1
    })
  });

  if (data.error || !data.result) {
    throw new Error("Unable to retrieve Ethereum balance.");
  }

  return {
    balance: formatUnits(BigInt(data.result), 18),
    symbol: "ETH",
    network: "Ethereum Sepolia"
  };
}

// Retrieve ERC-20 USDT balance on Sepolia.
async function getEthereumUsdtBalance(address) {
  const walletAddress = address
    .slice(2)
    .toLowerCase()
    .padStart(64, "0");

  const data = await fetchJson(ETHEREUM_RPC, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "eth_call",
      params: [
        {
          to: ETHEREUM_USDT_CONTRACT,
          data: `0x70a08231${walletAddress}`
        },
        "latest"
      ],
      id: 1
    })
  });

  if (data.error || !data.result) {
    throw new Error("Unable to retrieve Ethereum USDT balance.");
  }

  return {
    balance: formatUnits(BigInt(data.result), 6),
    symbol: "USDT",
    network: "Ethereum Sepolia · ERC-20"
  };
}

async function getTronBalance(address) {
  const data = await fetchJson(`${TRON_API}/wallet/getaccount`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      address,
      visible: true
    })
  });

  if (!data || !data.address) {
    throw new Error("Unable to retrieve TRON account.");
  }

  const sun = BigInt(data.balance ?? 0);

  return {
    balance: formatUnits(sun, 6),
    symbol: "TRX",
    network: "TRON Nile Testnet"
  };
}

// Retrieve TRC-20 USDT balance on Nile.
async function getTronUsdtBalance(address) {
  const addressHex = tronAddressToHex(address);

  const parameter = addressHex
    .slice(2)
    .padStart(64, "0");

  const data = await fetchJson(
    `${TRON_API}/wallet/triggerconstantcontract`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        owner_address: address,
        contract_address: TRON_USDT_CONTRACT,
        function_selector: "balanceOf(address)",
        parameter,
        visible: true
      })
    }
  );

  if (
    !data.result?.result ||
    !data.constant_result?.[0]
  ) {
    throw new Error("Unable to retrieve TRON USDT balance.");
  }

  const tokenAmount = BigInt(
    `0x${data.constant_result[0]}`
  );

  return {
    balance: formatUnits(tokenAmount, 6),
    symbol: "USDT",
    network: "TRON Nile · TRC-20"
  };
}

async function safelyGetBalance(callback) {
  try {
    return await callback();
  } catch (error) {
    console.error("Blockchain balance error:", error.message);

    return {
      error: "Balance temporarily unavailable."
    };
  }
}


export async function getBlockchainBalances() {
  return {
    success: true,
    balances: {
      bitcoin: {
        error: "External blockchain balances are not enabled."
      },
      ethereum: {
        error: "External blockchain balances are not enabled."
      },
      ethereumUsdt: {
        error: "External blockchain balances are not enabled."
      },
      tron: {
        error: "External blockchain balances are not enabled."
      },
      tronUsdt: {
        error: "External blockchain balances are not enabled."
      }
    },
    updatedAt: new Date().toISOString()
  };
}