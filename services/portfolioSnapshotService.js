
import pool from "../config/db.js";
import { getUserWallets } from "../models/walletModel.js";
import { getMarketPrices } from "./marketService.js";

// Create the portfolio history table.
export async function createPortfolioSnapshotsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_snapshots (
      id BIGSERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      snapshot_hour TIMESTAMPTZ NOT NULL,
      total_value_usd NUMERIC(30, 10) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),

      UNIQUE (user_id, snapshot_hour)
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_portfolio_snapshots_user_hour
    ON portfolio_snapshots (user_id, snapshot_hour DESC);
  `);
}

// Record the current portfolio value for every wallet owner.
export async function recordPortfolioSnapshots() {
  const marketPrices = await getMarketPrices();

  if (!Array.isArray(marketPrices) || marketPrices.length === 0) {
    throw new Error("Market prices are unavailable.");
  }

  const priceMap = new Map();

  for (const coin of marketPrices) {
    const price = Number(coin.price);

    if (
      coin.symbol &&
      Number.isFinite(price) &&
      price > 0
    ) {
      priceMap.set(coin.symbol.toUpperCase(), price);
    }
  }

  const usersResult = await pool.query(`
    SELECT id
    FROM users
    WHERE wallet_created = TRUE
  `);

  let recordedCount = 0;

  for (const user of usersResult.rows) {
    const wallets = await getUserWallets(user.id);

    if (!wallets.length) {
      continue;
    }

    let totalValueUsd = 0;
    let hasMissingPrice = false;

    for (const wallet of wallets) {
      const balance = Number(wallet.balance);

      if (!Number.isFinite(balance) || balance < 0) {
        hasMissingPrice = true;
        break;
      }

      const symbol = wallet.symbol.toUpperCase();

      const price = symbol === "USD"
        ? 1
        : priceMap.get(symbol);

      if (price === undefined) {
        hasMissingPrice = true;
        break;
      }

      totalValueUsd += balance * price;
    }

    // Do not save incomplete portfolio valuations.
    if (hasMissingPrice || !Number.isFinite(totalValueUsd)) {
      continue;
    }

    await pool.query(
      `
        INSERT INTO portfolio_snapshots (
          user_id,
          snapshot_hour,
          total_value_usd
        )
        VALUES (
          $1,
          date_trunc('hour', NOW()),
          $2
        )
        ON CONFLICT (user_id, snapshot_hour)
        DO UPDATE SET
          total_value_usd = EXCLUDED.total_value_usd
      `,
      [user.id, totalValueUsd]
    );

    recordedCount++;
  }

  console.log(
    `Portfolio snapshots recorded for ${recordedCount} account(s).`
  );

  return recordedCount;
}
