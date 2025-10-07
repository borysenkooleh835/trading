/**
 * Token and DEX Address Validation Script
 * 
 * This file provides comprehensive validation utilities for token addresses and DEX factory
 * addresses across multiple blockchains. It includes functions to validate data integrity,
 * check for duplicates, and ensure proper formatting.
 * 
 * Key Features:
 * - Address format validation
 * - Duplicate detection
 * - Symbol validation
 * - Comprehensive reporting
 * - Block explorer integration (framework)
 * 
 * Usage:
 * const { runValidation } = require('./validation');
 * const results = await runValidation();
 */

// Import the token registry and DEX factories for validation
const { tokens } = require('./token_registry');
const dexFactories = require('./dex_factories');

/**
 * Block Explorer API Endpoints
 * 
 * These are the official API endpoints for each blockchain's block explorer.
 * In production, you would use these to validate addresses against actual contracts.
 */
const EXPLORER_APIS = {
  ethereum: 'https://api.etherscan.io/api',
  optimism: 'https://api-optimistic.etherscan.io/api',
  arbitrum: 'https://api.arbiscan.io/api',
  polygon: 'https://api.polygonscan.com/api',
  avalanche: 'https://api.snowtrace.io/api',
  base: 'https://api.basescan.org/api'
};

/**
 * API Keys Configuration
 * 
 * These should be set as environment variables in production.
 * Each block explorer requires its own API key for validation.
 */
const API_KEYS = {
  ethereum: process.env.ETHERSCAN_API_KEY || '',
  optimism: process.env.OPTIMISM_API_KEY || '',
  arbitrum: process.env.ARBISCAN_API_KEY || '',
  polygon: process.env.POLYGONSCAN_API_KEY || '',
  avalanche: process.env.SNOWTRACE_API_KEY || '',
  base: process.env.BASESCAN_API_KEY || ''
};

/**
 * Validate Token Address Against Block Explorer
 * 
 * This function validates a token address by checking its format and optionally
 * verifying it against the block explorer API. In production, you would make
 * actual API calls to validate contract existence.
 * 
 * @param {string} chain - The blockchain name
 * @param {string} symbol - The token symbol
 * @param {string} address - The token contract address
 * @returns {Object} - Validation result with valid flag and error message
 * 
 * @example
 * const result = await validateTokenAddress('ethereum', 'USDC', '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48');
 * console.log(result); // { valid: true, error: null }
 */
async function validateTokenAddress(chain, symbol, address) {
  const apiUrl = EXPLORER_APIS[chain];
  const apiKey = API_KEYS[chain];
  
  // Check if we have an API URL for this chain
  if (!apiUrl) {
    console.warn(`No API URL found for chain: ${chain}`);
    return { valid: false, error: 'No API URL' };
  }

  try {
    // For now, we'll do basic validation without API calls
    // In production, you would make actual API calls to validate
    
    // Basic address format validation - must be 0x + 40 hex characters
    if (!address || !address.match(/^0x[a-fA-F0-9]{40}$/)) {
      return { valid: false, error: 'Invalid address format' };
    }

    // Check if address is not zero address - zero address is invalid
    if (address === '0x0000000000000000000000000000000000000000') {
      return { valid: false, error: 'Zero address' };
    }

    // For now, assume valid if format is correct
    // In production, you would make API calls like:
    // const response = await fetch(`${apiUrl}?module=contract&action=getabi&address=${address}&apikey=${apiKey}`);
    // const data = await response.json();
    // return { valid: data.status === '1', error: data.message };

    return { valid: true, error: null };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

/**
 * Validate DEX Factory Address
 * 
 * This function validates a DEX factory address by checking its format and
 * optionally verifying it against the block explorer API.
 * 
 * @param {string} chain - The blockchain name
 * @param {string} dexName - The DEX name
 * @param {string} version - The DEX version
 * @param {string} factoryAddress - The factory contract address
 * @returns {Object} - Validation result with valid flag and error message
 * 
 * @example
 * const result = await validateDexFactory('ethereum', 'uniswap', 'v3', '0x1F98431c8aD98523631AE4a59f267346ea31F984');
 * console.log(result); // { valid: true, error: null }
 */
async function validateDexFactory(chain, dexName, version, factoryAddress) {
  const apiUrl = EXPLORER_APIS[chain];
  const apiKey = API_KEYS[chain];
  
  // Check if we have an API URL for this chain
  if (!apiUrl) {
    console.warn(`No API URL found for chain: ${chain}`);
    return { valid: false, error: 'No API URL' };
  }

  try {
    // Basic address format validation - must be 0x + 40 hex characters
    if (!factoryAddress || !factoryAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      return { valid: false, error: 'Invalid factory address format' };
    }

    // Check if address is not zero address - zero address is invalid
    if (factoryAddress === '0x0000000000000000000000000000000000000000') {
      return { valid: false, error: 'Zero address' };
    }

    // For now, assume valid if format is correct
    // In production, you would validate against actual contracts
    
    return { valid: true, error: null };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

/**
 * Validate All Tokens in the Registry
 * 
 * This function validates all tokens across all chains in the registry.
 * It provides detailed reporting of valid and invalid tokens.
 * 
 * @returns {Object} - Validation results with statistics
 * 
 * @example
 * const results = await validateAllTokens();
 * console.log(`Valid: ${results.valid.length}, Invalid: ${results.invalid.length}`);
 */
async function validateAllTokens() {
  console.log('🔍 Validating all tokens...\n');
  
  const results = {
    valid: [],
    invalid: [],
    total: 0
  };

  // Iterate through all chains and validate each token
  for (const [chain, chainTokens] of Object.entries(tokens)) {
    console.log(`\n📋 Validating ${chain.toUpperCase()} tokens:`);
    
    for (const [symbol, tokenData] of Object.entries(chainTokens)) {
      results.total++;
      
      // Validate the token address
      const validation = await validateTokenAddress(chain, symbol, tokenData.address);
      
      if (validation.valid) {
        results.valid.push({ chain, symbol, address: tokenData.address });
        console.log(`  ✅ ${symbol}: ${tokenData.address}`);
      } else {
        results.invalid.push({ 
          chain, 
          symbol, 
          address: tokenData.address, 
          error: validation.error 
        });
        console.log(`  ❌ ${symbol}: ${tokenData.address} - ${validation.error}`);
      }
    }
  }

  // Print validation summary
  console.log(`\n📊 Token Validation Results:`);
  console.log(`  Total tokens: ${results.total}`);
  console.log(`  Valid: ${results.valid.length}`);
  console.log(`  Invalid: ${results.invalid.length}`);
  
  return results;
}

/**
 * Validate All DEX Factories
 * 
 * This function validates all DEX factory addresses across all chains.
 * It provides detailed reporting of valid and invalid factories.
 * 
 * @returns {Object} - Validation results with statistics
 * 
 * @example
 * const results = await validateAllDexFactories();
 * console.log(`Valid: ${results.valid.length}, Invalid: ${results.invalid.length}`);
 */
async function validateAllDexFactories() {
  console.log('\n🔍 Validating all DEX factories...\n');
  
  const results = {
    valid: [],
    invalid: [],
    total: 0
  };

  // Iterate through all chains and validate each DEX factory
  for (const [chain, dexes] of Object.entries(dexFactories)) {
    console.log(`\n📋 Validating ${chain.toUpperCase()} DEXes:`);
    
    for (const [dexName, versions] of Object.entries(dexes)) {
      for (const [version, config] of Object.entries(versions)) {
        results.total++;
        
        // Get the factory address (could be factory or vault)
        const factoryAddress = config.factory || config.vault;
        const validation = await validateDexFactory(chain, dexName, version, factoryAddress);
        
        if (validation.valid) {
          results.valid.push({ chain, dexName, version, address: factoryAddress });
          console.log(`  ✅ ${dexName} ${version}: ${factoryAddress}`);
        } else {
          results.invalid.push({ 
            chain, 
            dexName, 
            version, 
            address: factoryAddress, 
            error: validation.error 
          });
          console.log(`  ❌ ${dexName} ${version}: ${factoryAddress} - ${validation.error}`);
        }
      }
    }
  }

  // Print validation summary
  console.log(`\n📊 DEX Factory Validation Results:`);
  console.log(`  Total factories: ${results.total}`);
  console.log(`  Valid: ${results.valid.length}`);
  console.log(`  Invalid: ${results.invalid.length}`);
  
  return results;
}

/**
 * Check for Duplicate Addresses Within the Same Chain
 * 
 * This function identifies duplicate addresses within the same chain.
 * Duplicate addresses can cause issues in arbitrage systems.
 * 
 * @returns {Array} - Array of duplicate address objects
 * 
 * @example
 * const duplicates = checkDuplicateAddresses();
 * console.log(`Found ${duplicates.length} duplicate addresses`);
 */
function checkDuplicateAddresses() {
  console.log('\n🔍 Checking for duplicate addresses...\n');
  
  const duplicates = [];
  
  // Check each chain for duplicate addresses
  for (const [chain, chainTokens] of Object.entries(tokens)) {
    const addressMap = new Map();
    
    // Check each token in the chain
    for (const [symbol, tokenData] of Object.entries(chainTokens)) {
      if (addressMap.has(tokenData.address)) {
        // Found a duplicate address
        duplicates.push({
          chain,
          address: tokenData.address,
          symbols: [addressMap.get(tokenData.address), symbol]
        });
      } else {
        // First time seeing this address
        addressMap.set(tokenData.address, symbol);
      }
    }
  }
  
  // Report findings
  if (duplicates.length > 0) {
    console.log('❌ Found duplicate addresses:');
    duplicates.forEach(dup => {
      console.log(`  ${dup.chain}: ${dup.address} -> ${dup.symbols.join(', ')}`);
    });
  } else {
    console.log('✅ No duplicate addresses found');
  }
  
  return duplicates;
}

/**
 * Check for Invalid Token Symbols
 * 
 * This function identifies invalid token symbols based on various criteria:
 * - Invalid characters (non-alphanumeric, non-underscore)
 * - Numeric-only symbols
 * - Invalid length (too short or too long)
 * 
 * @returns {Array} - Array of invalid symbol objects
 * 
 * @example
 * const invalidSymbols = checkInvalidSymbols();
 * console.log(`Found ${invalidSymbols.length} invalid symbols`);
 */
function checkInvalidSymbols() {
  console.log('\n🔍 Checking for invalid token symbols...\n');
  
  const invalidSymbols = [];
  
  // Check each chain for invalid symbols
  for (const [chain, chainTokens] of Object.entries(tokens)) {
    for (const symbol of Object.keys(chainTokens)) {
      // Check for symbols with invalid characters (only alphanumeric + underscore allowed)
      if (!symbol.match(/^[A-Za-z0-9_]+$/)) {
        invalidSymbols.push({ chain, symbol });
      }
      
      // Check for symbols that are just numbers (not allowed)
      if (symbol.match(/^\d+$/)) {
        invalidSymbols.push({ chain, symbol, reason: 'Numeric only' });
      }
      
      // Check for symbols that are too short or too long (1-20 characters allowed)
      if (symbol.length < 1 || symbol.length > 20) {
        invalidSymbols.push({ chain, symbol, reason: 'Invalid length' });
      }
    }
  }
  
  // Report findings
  if (invalidSymbols.length > 0) {
    console.log('❌ Found invalid symbols:');
    invalidSymbols.forEach(invalid => {
      console.log(`  ${invalid.chain}: ${invalid.symbol}${invalid.reason ? ` - ${invalid.reason}` : ''}`);
    });
  } else {
    console.log('✅ All symbols are valid');
  }
  
  return invalidSymbols;
}

/**
 * Main Validation Function
 * 
 * This is the main function that runs all validation checks and provides
 * a comprehensive report of the registry's data integrity.
 * 
 * @returns {Object} - Comprehensive validation results
 * 
 * @example
 * const results = await runValidation();
 * console.log(`Total issues: ${results.totalIssues}`);
 */
async function runValidation() {
  console.log('🚀 Starting comprehensive validation...\n');
  
  try {
    // Run all validation checks
    const tokenResults = await validateAllTokens();
    const dexResults = await validateAllDexFactories();
    const duplicates = checkDuplicateAddresses();
    const invalidSymbols = checkInvalidSymbols();
    
    // Calculate total issues
    const totalIssues = tokenResults.invalid.length + dexResults.invalid.length + duplicates.length + invalidSymbols.length;
    
    // Print comprehensive summary
    console.log('\n📋 VALIDATION SUMMARY:');
    console.log('=====================');
    console.log(`Tokens: ${tokenResults.valid.length}/${tokenResults.total} valid`);
    console.log(`DEX Factories: ${dexResults.valid.length}/${dexResults.total} valid`);
    console.log(`Duplicate Addresses: ${duplicates.length}`);
    console.log(`Invalid Symbols: ${invalidSymbols.length}`);
    
    if (totalIssues === 0) {
      console.log('\n🎉 All validations passed!');
    } else {
      console.log(`\n⚠️  Found ${totalIssues} issues that need attention.`);
    }
    
    // Return comprehensive results
    return {
      tokenResults,
      dexResults,
      duplicates,
      invalidSymbols,
      totalIssues
    };
    
  } catch (error) {
    console.error('❌ Validation failed:', error);
    throw error;
  }
}

// Export all validation functions for use in other modules
module.exports = {
  validateTokenAddress,
  validateDexFactory,
  validateAllTokens,
  validateAllDexFactories,
  checkDuplicateAddresses,
  checkInvalidSymbols,
  runValidation
};

// Run validation if this file is executed directly
if (require.main === module) {
  runValidation().catch(console.error);
} 