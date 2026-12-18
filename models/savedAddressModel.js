import pool from "../config/db.js";

// Get all saved addresses belonging to a user
export async function getSavedAddresses(userId) {
  const result = await pool.query(
    `SELECT *
     FROM saved_wallet_addresses
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );

  return result.rows;
}
// Save a new wallet address
export async function createSavedAddress(
  userId,
  label,
  walletAddress,
  assetSymbol,
  network
) {
  const result = await pool.query(
    `INSERT INTO saved_wallet_addresses
     (user_id, label, wallet_address, asset_symbol, network)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [userId, label, walletAddress, assetSymbol, network]
  );

  return result.rows[0];
}

// Update a saved wallet address
export async function updateSavedAddress(
  addressId,
  userId,
  label,
  walletAddress,
  assetSymbol,
  network
) {
  const result = await pool.query(
    `UPDATE saved_wallet_addresses
     SET label = $1,
         wallet_address = $2,
         asset_symbol = $3,
         network = $4
     WHERE id = $5 AND user_id = $6
     RETURNING *`,
    [label, walletAddress, assetSymbol, network, addressId, userId]
  );

  return result.rows[0];
}

// Delete a saved wallet address
export async function deleteSavedAddress(addressId, userId) {
  const result = await pool.query(
    `DELETE FROM saved_wallet_addresses
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [addressId, userId]
  );

  return result.rows[0];
}