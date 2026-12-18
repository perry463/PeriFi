const COIN_IDS = "bitcoin,ethereum,tether,solana,ripple,tron";
const marketCache = {
  data: null,
  timestamp: 0
};

const MARKET_CACHE_DURATION = 2 * 60 * 1000;

let marketPricesRequest = null;



export async function getMarketPrices() {
  // Check whether we already have fresh market data
  if (
    marketCache.data &&
    Date.now() - marketCache.timestamp < MARKET_CACHE_DURATION
  ) {
    return marketCache.data;
  }

  // Reuse an existing request instead of sending another one
  if (marketPricesRequest) {
    return marketPricesRequest;
  }

  marketPricesRequest = (async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${COIN_IDS}&order=market_cap_desc&sparkline=false&price_change_percentage=24h`
      );

      if (!response.ok) {
        throw new Error(`Market API error: ${response.status}`);
      }

      const coins = await response.json();

      const marketData = coins.map((coin) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        image: coin.image,
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap
      }));

      // Save the successful response
      marketCache.data = marketData;
      marketCache.timestamp = Date.now();

      return marketData;

    } catch (error) {
      console.error("Unable to fetch market prices:", error.message);

      // Use previous data if the API is unavailable
      if (marketCache.data) {
        console.log("Using previously cached market prices.");
        return marketCache.data;
      }

      return [];

    } finally {
      // Allow another request after this one finishes
      marketPricesRequest = null;
    }
  })();

  return marketPricesRequest;
}


const SUPPORTED_COINS = [
  "bitcoin",
  "ethereum",
  "tether",
  "solana",
  "ripple"
];

const SUPPORTED_PERIODS = ["1", "7", "30", "365"];
const chartCache = new Map();
const CHART_CACHE_DURATION = 2 * 60 * 1000;

export async function getCoinMarketChart(coinId, days = "1") {
  if (!SUPPORTED_COINS.includes(coinId)) {
    throw new Error("Unsupported cryptocurrency.");
  }

  if (!SUPPORTED_PERIODS.includes(days)) {
    throw new Error("Unsupported chart period.");
  }

  const cacheKey = `${coinId}-${days}`;
  const cachedData = chartCache.get(cacheKey);

  // Return cached data if it is less than 2 minutes old
  if (
    cachedData &&
    Date.now() - cachedData.timestamp < CHART_CACHE_DURATION
  ) {
    return cachedData.data;
  }

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
    );

    if (!response.ok) {
      throw new Error(`Market chart API error: ${response.status}`);
    }

    const data = await response.json();

    const chartData = data.prices.map(([timestamp, price]) => ({
      time: timestamp,
      price
    }));

    chartCache.set(cacheKey, {
      data: chartData,
      timestamp: Date.now()
    });

    return chartData;

  } catch (error) {
    console.error("Unable to fetch market chart:", error.message);

    // Use older data if CoinGecko temporarily rejects the request
    if (cachedData) {
      console.log("Using previously cached chart data.");
      return cachedData.data;
    }

    throw error;
  }
}


// export async function getCoinMarketChart(coinId, days = "1") {
//   try {
//     if (!SUPPORTED_COINS.includes(coinId)) {
//       throw new Error("Unsupported cryptocurrency.");
//     }

//     if (!SUPPORTED_PERIODS.includes(days)) {
//       throw new Error("Unsupported chart period.");
//     }

//     const response = await fetch(
//       `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
//     );

//     if (!response.ok) {
//       throw new Error(`Market chart API error: ${response.status}`);
//     }

//     const data = await response.json();

//     return data.prices.map(([timestamp, price]) => ({
//       time: timestamp,
//       price
//     }));

//   } catch (error) {
//     console.error("Unable to fetch market chart:", error.message);
//     throw error;
//   }
// }
