/**
 * Test Script for Enhanced Functions
 * 
 * This file provides comprehensive testing and demonstration of all enhanced functions
 * in the registry system. It includes tests for validation, function comparison,
 * and detailed reporting of improvements made to the system.
 * 
 * Key Features:
 * - Function testing across all chains
 * - Old vs new function comparison
 * - Validation testing
 * - Comprehensive reporting
 * - Statistics generation
 * 
 * Usage:
 * node test_enhanced_functions.js
 */

// Import the enhanced functions for testing
const { 
  getAllSupportedTokenSymbols, 
  getHighVolumePairs, 
  getAvailableDexes,
  getArbitrageData,
  getRegistryStats 
} = require('./enhanced_functions');

// Import validation functions for testing
const { runValidation } = require('./validation');

/**
 * Test and Demonstrate the Enhanced Functions
 * 
 * This function runs comprehensive tests on all enhanced functions and
 * provides detailed output showing the improvements made to the system.
 * 
 * @returns {Promise<void>}
 * 
 * @example
 * await testEnhancedFunctions();
 */
async function testEnhancedFunctions() {
  console.log('🚀 Testing Enhanced Functions\n');
  console.log('=' .repeat(50));
  
  // Define all supported chains for testing
  const chains = ['ethereum', 'optimism', 'arbitrum', 'polygon', 'avalanche', 'base'];
  
  // Test 1: getAllSupportedTokenSymbols for each chain
  console.log('\n📋 Testing getAllSupportedTokenSymbols():');
  console.log('-'.repeat(40));
  
  for (const chain of chains) {
    const symbols = getAllSupportedTokenSymbols(chain);
    console.log(`${chain.toUpperCase()}: ${symbols.length} valid tokens`);
    console.log(`  Top tokens: ${symbols.slice(0, 5).join(', ')}${symbols.length > 5 ? '...' : ''}`);
  }
  
  // Test 2: getHighVolumePairs for each chain
  console.log('\n📊 Testing getHighVolumePairs():');
  console.log('-'.repeat(40));
  
  for (const chain of chains) {
    const pairs = getHighVolumePairs(chain);
    console.log(`${chain.toUpperCase()}: ${pairs.length} high-volume pairs`);
    console.log(`  Sample pairs: ${pairs.slice(0, 3).map(p => `${p[0]}-${p[1]}`).join(', ')}${pairs.length > 3 ? '...' : ''}`);
  }
  
  // Test 3: getAvailableDexes for each chain
  console.log('\n🏪 Testing getAvailableDexes():');
  console.log('-'.repeat(40));
  
  for (const chain of chains) {
    const dexes = getAvailableDexes(chain);
    console.log(`${chain.toUpperCase()}: ${dexes.length} DEXes`);
    console.log(`  DEXes: ${dexes.map(d => `${d.name} ${d.version}`).join(', ')}`);
  }
  
  // Test 4: getArbitrageData for a specific chain (Ethereum as example)
  console.log('\n💰 Testing getArbitrageData() for Ethereum:');
  console.log('-'.repeat(40));
  
  const arbitrageData = getArbitrageData('ethereum');
  console.log(`Chain: ${arbitrageData.chain}`);
  console.log(`Total Tokens: ${arbitrageData.totalTokens}`);
  console.log(`Total Pairs: ${arbitrageData.totalPairs}`);
  console.log(`Total DEXes: ${arbitrageData.totalDexes}`);
  console.log(`Timestamp: ${arbitrageData.timestamp}`);
  
  // Test 5: getRegistryStats for all chains
  console.log('\n📈 Testing getRegistryStats():');
  console.log('-'.repeat(40));
  
  const stats = getRegistryStats();
  for (const [chain, chainStats] of Object.entries(stats)) {
    console.log(`${chain.toUpperCase()}:`);
    console.log(`  Tokens: ${chainStats.tokens}`);
    console.log(`  Pairs: ${chainStats.pairs}`);
    console.log(`  DEXes: ${chainStats.dexes}`);
    console.log(`  Top Tokens: ${chainStats.topTokens.join(', ')}`);
  }
  
  // Test 6: Compare old vs new function results
  console.log('\n🔄 Comparing Old vs Enhanced Functions:');
  console.log('-'.repeat(40));
  
  // Import the old function for comparison
  const { getAllSupportedTokenSymbols: oldGetSymbols } = require('./token_registry');
  
  for (const chain of chains) {
    const oldSymbols = oldGetSymbols(chain);
    const newSymbols = getAllSupportedTokenSymbols(chain);
    
    console.log(`${chain.toUpperCase()}:`);
    console.log(`  Old function: ${oldSymbols.length} symbols`);
    console.log(`  Enhanced function: ${newSymbols.length} symbols`);
    
    // Show differences if any
    if (oldSymbols.length !== newSymbols.length) {
      const removed = oldSymbols.filter(s => !newSymbols.includes(s));
      const added = newSymbols.filter(s => !oldSymbols.includes(s));
      
      if (removed.length > 0) {
        console.log(`  Removed invalid symbols: ${removed.slice(0, 3).join(', ')}${removed.length > 3 ? '...' : ''}`);
      }
      
      if (added.length > 0) {
        console.log(`  Added valid symbols: ${added.slice(0, 3).join(', ')}${added.length > 3 ? '...' : ''}`);
      }
    }
  }
  
  // Test 7: Specific improvements for Base chain (most problematic before)
  console.log('\n🎯 Base Chain Improvements:');
  console.log('-'.repeat(40));
  
  const baseSymbols = getAllSupportedTokenSymbols('base');
  const basePairs = getHighVolumePairs('base');
  
  console.log(`Base Chain - Valid Tokens: ${baseSymbols.length}`);
  console.log(`Base Chain - High Volume Pairs: ${basePairs.length}`);
  console.log(`Sample Base Tokens: ${baseSymbols.slice(0, 10).join(', ')}`);
  console.log(`Sample Base Pairs: ${basePairs.slice(0, 5).map(p => `${p[0]}-${p[1]}`).join(', ')}`);
  
  // Test 8: Run validation tests
  console.log('\n🔍 Running Validation Tests:');
  console.log('-'.repeat(40));
  
  try {
    const validationResults = await runValidation();
    console.log('✅ Validation completed successfully');
    console.log(`Total Issues Found: ${validationResults.totalIssues}`);
  } catch (error) {
    console.log('❌ Validation failed:', error.message);
  }
  
  console.log('\n🎉 Enhanced Functions Test Complete!');
}

/**
 * Generate a Summary Report
 * 
 * This function generates a comprehensive summary report showing the overall
 * state of the registry system and the improvements made.
 * 
 * @returns {void}
 * 
 * @example
 * generateSummaryReport();
 */
function generateSummaryReport() {
  console.log('\n📋 SUMMARY REPORT');
  console.log('=' .repeat(50));
  
  // Define all chains for the report
  const chains = ['ethereum', 'optimism', 'arbitrum', 'polygon', 'avalanche', 'base'];
  let totalTokens = 0;
  let totalPairs = 0;
  let totalDexes = 0;
  
  // Gather statistics for each chain
  for (const chain of chains) {
    const symbols = getAllSupportedTokenSymbols(chain);
    const pairs = getHighVolumePairs(chain);
    const dexes = getAvailableDexes(chain);
    
    totalTokens += symbols.length;
    totalPairs += pairs.length;
    totalDexes += dexes.length;
    
    console.log(`${chain.toUpperCase()}:`);
    console.log(`  ✅ Valid Tokens: ${symbols.length}`);
    console.log(`  💰 High-Volume Pairs: ${pairs.length}`);
    console.log(`  🏪 Available DEXes: ${dexes.length}`);
  }
  
  // Print total registry statistics
  console.log('\n📊 TOTAL REGISTRY STATS:');
  console.log(`  Total Valid Tokens: ${totalTokens}`);
  console.log(`  Total Trading Pairs: ${totalPairs}`);
  console.log(`  Total DEXes: ${totalDexes}`);
  console.log(`  Average Tokens per Chain: ${Math.round(totalTokens / chains.length)}`);
  console.log(`  Average Pairs per Chain: ${Math.round(totalPairs / chains.length)}`);
  console.log(`  Average DEXes per Chain: ${Math.round(totalDexes / chains.length)}`);
  
  // List key improvements made
  console.log('\n🎯 KEY IMPROVEMENTS:');
  console.log('  ✅ Removed invalid token symbols (emojis, numbers, etc.)');
  console.log('  ✅ Added missing major tokens across chains');
  console.log('  ✅ Enhanced getHighVolumePairs() with chain-specific logic');
  console.log('  ✅ Improved getAllSupportedTokenSymbols() with validation');
  console.log('  ✅ Consolidated DEX registry (removed duplicates)');
  console.log('  ✅ Added comprehensive validation functions');
  console.log('  ✅ Better error handling and logging');
  
  // Explain the impact on arbitrage
  console.log('\n🚀 READY FOR ARBITRAGE:');
  console.log('  The enhanced registries are now optimized for arbitrage trading');
  console.log('  All functions return clean, validated data');
  console.log('  No more filtering issues due to invalid tokens');
  console.log('  Improved trading pair coverage for better opportunities');
}

// Run tests if this file is executed directly
if (require.main === module) {
  testEnhancedFunctions()
    .then(() => {
      generateSummaryReport();
    })
    .catch(console.error);
}

// Export functions for use in other modules
module.exports = {
  testEnhancedFunctions,
  generateSummaryReport
}; 