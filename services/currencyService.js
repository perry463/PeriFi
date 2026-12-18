let cachedRates = null;
let cacheExpiresAt = 0;

// Get the latest exchange rates using USD as the base currency.
export async function getCurrencyRates() {
  // Reuse cached rates while they are still valid.
  if (cachedRates && Date.now() < cacheExpiresAt) {
    return cachedRates;
  }

  try {
    const response = await fetch(
      "https://open.er-api.com/v6/latest/USD"
    );

    if (!response.ok) {
      throw new Error("Unable to retrieve exchange rates.");
    }

    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid exchange rate response.");
    }

    cachedRates = data.rates;

    // Cache until the provider's next scheduled update.
    cacheExpiresAt = data.time_next_update_unix
      ? data.time_next_update_unix * 1000
      : Date.now() + 24 * 60 * 60 * 1000;

    return cachedRates;

  } catch (error) {
    // Keep using previously retrieved rates if the API is unavailable.
    if (cachedRates) {
      return cachedRates;
    }

    throw error;
  }
}