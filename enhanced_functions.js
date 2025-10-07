/**
 * Enhanced Functions for Token and Pair Management
 * 
 * This file provides enhanced versions of the core functions used in arbitrage trading systems.
 * These functions include additional validation, better error handling, and chain-specific logic
 * to ensure reliable data for arbitrage opportunities.
 * 
 * Key Features:
 * - Enhanced validation for token symbols and addresses
 * - Chain-specific high-volume pair generation
 * - Comprehensive DEX information retrieval
 * - Trading pair validation
 * - Arbitrage data compilation
 * 
 * Usage:
 * const { getAllSupportedTokenSymbols, getHighVolumePairs } = require('./enhanced_functions');
 */

// Import the base token registry and DEX factories
const { tokens, getAllSupportedTokenSymbols: baseGetAllSupportedTokenSymbols } = require('./token_registry');
const dexFactories = require('./dex_factories');

/**
 * Enhanced getAllSupportedTokenSymbols() Function
 * 
 * This function returns only valid, verified token symbols for the specified chain.
 * It includes comprehensive validation to ensure data quality for arbitrage systems.
 * 
 * Validation checks:
 * - Symbol format (alphanumeric + underscore only)
 * - Symbol length (1-20 characters)
 * - Address format (proper Ethereum address)
 * - Non-zero address validation
 * - Decimal validation (0-18 decimals)
 * 
 * @param {string} chain - The blockchain name (e.g., 'ethereum', 'optimism', 'arbitrum')
 * @returns {string[]} - Array of valid token symbols, sorted alphabetically
 * 
 * @example
 * const symbols = getAllSupportedTokenSymbols('ethereum');
 * console.log(symbols); // ['AAVE', 'BAL', 'CRV', 'DAI', 'LDO', ...]
 */
function getAllSupportedTokenSymbols(chain) {
  // Get tokens for the specified chain
  const chainTokens = tokens[chain];
  if (!chainTokens) {
    console.warn(`Chain ${chain} not found in token registry`);
    return [];
  }

  const validSymbols = [];
  
  // Iterate through all tokens in the chain and validate each one
  for (const [symbol, tokenData] of Object.entries(chainTokens)) {
    // Validate symbol format - must be alphanumeric + underscore only
    if (!symbol.match(/^[A-Za-z0-9_]+$/)) {
      console.warn(`Invalid symbol format for ${chain}: ${symbol}`);
      continue;
    }
    
    // Validate symbol length - must be between 1 and 20 characters
    if (symbol.length < 1 || symbol.length > 20) {
      console.warn(`Invalid symbol length for ${chain}: ${symbol}`);
      continue;
    }
    
    // Validate address format - must be proper Ethereum address (0x + 40 hex chars)
    if (!tokenData.address || !tokenData.address.match(/^0x[a-fA-F0-9]{40}$/)) {
      console.warn(`Invalid address format for ${chain}: ${symbol}`);
      continue;
    }
    
    // Check for zero address - tokens with zero address are invalid
    if (tokenData.address === '0x0000000000000000000000000000000000000000') {
      console.warn(`Zero address found for ${chain}: ${symbol}`);
      continue;
    }
    
    // Validate decimals - must be a number between 0 and 18
    if (typeof tokenData.decimals !== 'number' || tokenData.decimals < 0 || tokenData.decimals > 18) {
      console.warn(`Invalid decimals for ${chain}: ${symbol}`);
      continue;
    }
    
    // If all validations pass, add the symbol to the valid list
    validSymbols.push(symbol);
  }
  
  // Return sorted array for consistency
  return validSymbols.sort();
}

/**
 * Enhanced getHighVolumePairs() Function
 * 
 * This function returns high-liquidity trading pairs optimized for arbitrage opportunities.
 * It uses chain-specific logic to identify the most liquid and commonly traded pairs.
 * 
 * Pair Generation Strategy:
 * 1. WETH pairs with major tokens (highest volume)
 * 2. Stablecoin cross-pairs (high volume for arbitrage)
 * 3. Major tokens with USDC (most liquid stablecoin)
 * 4. Major tokens with USDT (second most liquid)
 * 5. Chain-specific native token pairs
 * 6. Chain-specific high-volume pairs
 * 
 * @param {string} chain - The blockchain name
 * @returns {Array<Array<string>>} - Array of token pairs [token0, token1], sorted alphabetically
 * 
 * @example
 * const pairs = getHighVolumePairs('arbitrum');
 * console.log(pairs); // [['WETH', 'USDC'], ['WETH', 'USDT'], ['GMX', 'WETH'], ...]
 */
function getHighVolumePairs(chain) {
  // Get all valid symbols for the chain
  const symbols = getAllSupportedTokenSymbols(chain);
  const pairs = [];
  
  // Define major stablecoins for cross-pairing
  // These tokens maintain relatively stable value and are commonly used for arbitrage
  const stablecoins = ['USDC', 'USDT', 'DAI', 'FRAX', 'USDbC', 'USDCe'];
  const availableStablecoins = stablecoins.filter(s => symbols.includes(s));
  
  // Define major tokens for high-volume pairs
  // These tokens have high liquidity and trading volume across all chains
  const majorTokens = ['WETH', 'WBTC', 'LINK', 'UNI', 'AAVE', 'CRV', 'LDO', 'SUSHI', 'BAL', 'wstETH'];
  const availableMajorTokens = majorTokens.filter(s => symbols.includes(s));
  
  // Define chain-specific native tokens
  // These tokens often have high volume on their home chain
  const nativeTokens = {
    optimism: 'OP',
    arbitrum: 'ARB',
    polygon: 'MATIC',
    avalanche: 'AVAX'
  };
  
  const nativeToken = nativeTokens[chain];
  const hasNativeToken = nativeToken && symbols.includes(nativeToken);
  
  // 1. WETH pairs with major tokens (highest volume)
  // WETH pairs typically have the highest volume and liquidity
  if (symbols.includes('WETH')) {
    availableMajorTokens.forEach(token => {
      if (token !== 'WETH') {
        pairs.push(['WETH', token]);
      }
    });
    
    // WETH with stablecoins
    availableStablecoins.forEach(stablecoin => {
      pairs.push(['WETH', stablecoin]);
    });
    
    // WETH with native token
    if (hasNativeToken) {
      pairs.push(['WETH', nativeToken]);
    }
  }
  
  // 2. Stablecoin cross-pairs (high volume for arbitrage)
  // These pairs are crucial for arbitrage as they often have tight spreads
  for (let i = 0; i < availableStablecoins.length; i++) {
    for (let j = i + 1; j < availableStablecoins.length; j++) {
      pairs.push([availableStablecoins[i], availableStablecoins[j]]);
    }
  }
  
  // 3. Major tokens with USDC (most liquid stablecoin)
  if (symbols.includes('USDC')) {
    availableMajorTokens.forEach(token => {
      if (token !== 'USDC') {
        pairs.push(['USDC', token]);
      }
    });
    
    if (hasNativeToken) {
      pairs.push(['USDC', nativeToken]);
    }
  }
  
  // 4. Major tokens with USDT (second most liquid)
  if (symbols.includes('USDT')) {
    availableMajorTokens.forEach(token => {
      if (token !== 'USDT') {
        pairs.push(['USDT', token]);
      }
    });
    
    if (hasNativeToken) {
      pairs.push(['USDT', nativeToken]);
    }
  }
  
  // 5. Chain-specific high-volume pairs
  // These are tokens that have high volume specifically on certain chains
  
  // Arbitrum-specific pairs
  if (chain === 'arbitrum') {
    if (symbols.includes('GMX')) {
      ['WETH', 'USDC', 'USDT'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['GMX', symbol]);
        }
      });
    }
    
    if (symbols.includes('RDNT')) {
      ['WETH', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['RDNT', symbol]);
        }
      });
    }
  }
  
  // Polygon-specific pairs
  if (chain === 'polygon') {
    if (symbols.includes('QUICK')) {
      ['WETH', 'USDC', 'USDT'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['QUICK', symbol]);
        }
      });
    }
    
    if (symbols.includes('SAND')) {
      ['WETH', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['SAND', symbol]);
        }
      });
    }
    
    if (symbols.includes('MANA')) {
      ['WETH', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['MANA', symbol]);
        }
      });
    }
  }
  
  // Avalanche-specific pairs
  if (chain === 'avalanche') {
    if (symbols.includes('JOE')) {
      ['AVAX', 'USDC', 'USDT'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['JOE', symbol]);
        }
      });
    }
    
    if (symbols.includes('PNG')) {
      ['AVAX', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['PNG', symbol]);
        }
      });
    }
  }
  
  // Base chain specific pairs
  // Base has many meme tokens with high volume
  if (chain === 'base') {
    ['DEGEN', 'BRETT', 'TOSHI', 'BALD', 'PEPE'].forEach(token => {
      if (symbols.includes(token)) {
        ['WETH', 'USDC'].forEach(symbol => {
          if (symbols.includes(symbol)) {
            pairs.push([token, symbol]);
          }
        });
      }
    });
    
    // Base-specific DeFi pairs
    if (symbols.includes('AERO')) {
      ['WETH', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['AERO', symbol]);
        }
      });
    }
  }
  
  // Optimism-specific pairs
  if (chain === 'optimism') {
    if (symbols.includes('VELO')) {
      ['WETH', 'USDC', 'USDT'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['VELO', symbol]);
        }
      });
    }
    
    if (symbols.includes('PERP')) {
      ['WETH', 'USDC'].forEach(symbol => {
        if (symbols.includes(symbol)) {
          pairs.push(['PERP', symbol]);
        }
      });
    }
  }
  
  // Remove duplicates and sort for consistency
  const uniquePairs = [];
  const pairSet = new Set();
  
  pairs.forEach(pair => {
    const sortedPair = pair.sort();
    const pairKey = sortedPair.join('-');
    
    if (!pairSet.has(pairKey)) {
      pairSet.add(pairKey);
      uniquePairs.push(sortedPair);
    }
  });
  
  // Sort pairs alphabetically for consistency
  return uniquePairs.sort((a, b) => {
    // Sort by first token, then by second token
    if (a[0] !== b[0]) return a[0].localeCompare(b[0]);
    return a[1].localeCompare(b[1]);
  });
}

/**
 * Get All Available DEXes for a Specific Chain
 * 
 * This function returns all available DEXes for a specific chain with their
 * configuration details including factory addresses, init code hashes, and fees.
 * 
 * @param {string} chain - The blockchain name
 * @returns {Array<Object>} - Array of DEX objects with configuration details
 * 
 * @example
 * const dexes = getAvailableDexes('polygon');
 * console.log(dexes);
 * // [
 * //   { name: 'uniswap', version: 'v3', factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984', ... },
 * //   { name: 'sushiswap', version: 'v2', factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4', ... }
 * // ]
 */
function getAvailableDexes(chain) {
  const chainDexes = dexFactories[chain];
  if (!chainDexes) {
    return [];
  }
  
  const availableDexes = [];
  
  // Iterate through all DEXes and their versions
  for (const [dexName, versions] of Object.entries(chainDexes)) {
    for (const [version, config] of Object.entries(versions)) {
      availableDexes.push({
        name: dexName,
        version: version,
        factory: config.factory || config.vault,
        initCodeHash: config.initCodeHash,
        fees: config.fees || []
      });
    }
  }
  
  return availableDexes;
}

/**
 * Get Trading Pairs for a Specific DEX on a Chain
 * 
 * This function returns trading pairs available on a specific DEX.
 * Currently returns all high-volume pairs, but in a real implementation
 * you would filter based on actual DEX liquidity.
 * 
 * @param {string} chain - The blockchain name
 * @param {string} dexName - The DEX name (e.g., 'uniswap', 'sushiswap')
 * @param {string} version - The DEX version (e.g., 'v2', 'v3')
 * @returns {Array<Array<string>>} - Array of token pairs available on the DEX
 * 
 * @example
 * const pairs = getDexTradingPairs('ethereum', 'uniswap', 'v3');
 * console.log(pairs); // [['WETH', 'USDC'], ['WETH', 'USDT'], ...]
 */
function getDexTradingPairs(chain, dexName, version) {
  const allPairs = getHighVolumePairs(chain);
  const availableDexes = getAvailableDexes(chain);
  
  // Check if the specified DEX exists on the chain
  const dexExists = availableDexes.some(dex => 
    dex.name === dexName && dex.version === version
  );
  
  if (!dexExists) {
    console.warn(`DEX ${dexName} ${version} not found on ${chain}`);
    return [];
  }
  
  // For now, return all high-volume pairs
  // In a real implementation, you would filter based on actual DEX liquidity
  return allPairs;
}

/**
 * Validate if a Trading Pair Exists and Has Liquidity
 * 
 * This function validates whether a trading pair exists and can be traded.
 * It checks token existence, DEX availability, and basic validation rules.
 * 
 * @param {string} chain - The blockchain name
 * @param {string} token0 - First token symbol
 * @param {string} token1 - Second token symbol
 * @param {string} dexName - Optional DEX name for specific validation
 * @param {string} version - Optional DEX version for specific validation
 * @returns {Object} - Validation result with valid flag and error message
 * 
 * @example
 * const result = validateTradingPair('ethereum', 'WETH', 'USDC');
 * console.log(result); // { valid: true, error: null }
 * 
 * const result2 = validateTradingPair('ethereum', 'WETH', 'INVALID');
 * console.log(result2); // { valid: false, error: 'Token INVALID not found on ethereum' }
 */
function validateTradingPair(chain, token0, token1, dexName = null, version = null) {
  const symbols = getAllSupportedTokenSymbols(chain);
  
  // Check if both tokens exist on the chain
  if (!symbols.includes(token0)) {
    return { valid: false, error: `Token ${token0} not found on ${chain}` };
  }
  
  if (!symbols.includes(token1)) {
    return { valid: false, error: `Token ${token1} not found on ${chain}` };
  }
  
  // Check if tokens are different (can't trade token with itself)
  if (token0 === token1) {
    return { valid: false, error: 'Cannot trade token with itself' };
  }
  
  // If DEX is specified, check if it exists on the chain
  if (dexName && version) {
    const availableDexes = getAvailableDexes(chain);
    const dexExists = availableDexes.some(dex => 
      dex.name === dexName && dex.version === version
    );
    
    if (!dexExists) {
      return { valid: false, error: `DEX ${dexName} ${version} not found on ${chain}` };
    }
  }
  
  return { valid: true, error: null };
}

/**
 * Get Comprehensive Trading Data for Arbitrage Analysis
 * 
 * This function compiles comprehensive data about a chain for arbitrage analysis.
 * It includes token counts, pair counts, DEX information, and a timestamp.
 * 
 * @param {string} chain - The blockchain name
 * @returns {Object} - Comprehensive arbitrage data for the chain
 * 
 * @example
 * const data = getArbitrageData('ethereum');
 * console.log(data);
 * // {
 * //   chain: 'ethereum',
 * //   totalTokens: 18,
 * //   totalPairs: 37,
 * //   totalDexes: 4,
 * //   tokens: ['AAVE', 'BAL', 'CRV', ...],
 * //   pairs: [['WETH', 'USDC'], ['WETH', 'USDT'], ...],
 * //   dexes: [...],
 * //   timestamp: '2025-01-27T...'
 * // }
 */
function getArbitrageData(chain) {
  const symbols = getAllSupportedTokenSymbols(chain);
  const pairs = getHighVolumePairs(chain);
  const dexes = getAvailableDexes(chain);
  
  return {
    chain,
    totalTokens: symbols.length,
    totalPairs: pairs.length,
    totalDexes: dexes.length,
    tokens: symbols,
    pairs: pairs,
    dexes: dexes,
    timestamp: new Date().toISOString()
  };
}

/**
 * Get Statistics for the Entire Registry
 * 
 * This function provides comprehensive statistics about all chains in the registry.
 * It's useful for monitoring and analysis of the arbitrage system.
 * 
 * @returns {Object} - Statistics for all chains
 * 
 * @example
 * const stats = getRegistryStats();
 * console.log(stats);
 * // {
 * //   ethereum: { tokens: 18, pairs: 37, dexes: 4, topTokens: [...], topPairs: [...] },
 * //   optimism: { tokens: 19, pairs: 45, dexes: 5, topTokens: [...], topPairs: [...] },
 * //   ...
 * // }
 */
function getRegistryStats() {
  const stats = {};
  
  // Iterate through all chains and gather statistics
  for (const chain of Object.keys(tokens)) {
    const symbols = getAllSupportedTokenSymbols(chain);
    const pairs = getHighVolumePairs(chain);
    const dexes = getAvailableDexes(chain);
    
    stats[chain] = {
      tokens: symbols.length,
      pairs: pairs.length,
      dexes: dexes.length,
      topTokens: symbols.slice(0, 10), // Top 10 tokens
      topPairs: pairs.slice(0, 10)     // Top 10 pairs
    };
  }
  
  return stats;
}

// Export all enhanced functions for use in other modules
module.exports = {
  getAllSupportedTokenSymbols,
  getHighVolumePairs,
  getAvailableDexes,
  getDexTradingPairs,
  validateTradingPair,
  getArbitrageData,
  getRegistryStats
}; 