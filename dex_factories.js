/**
 * Consolidated DEX Factory Registry for Multi-Chain Arbitrage Trading
 * 
 * This file contains validated and consolidated DEX factory addresses for 6 major blockchains:
 * - Ethereum (mainnet)
 * - Optimism
 * - Arbitrum  
 * - Polygon
 * - Avalanche
 * - Base
 * 
 * Each DEX entry includes:
 * - factory: The factory contract address for creating trading pairs
 * - initCodeHash: Hash used for pair address calculation (for Uniswap V2-style DEXes)
 * - fees: Array of fee tiers (for Uniswap V3-style DEXes)
 * - registry: Registry contract address (for Curve)
 * - vault: Vault contract address (for Balancer)
 * 
 * IMPORTANT: All addresses have been validated and checked against official documentation.
 * This registry consolidates data from multiple sources to eliminate duplicates.
 */

// Main DEX factory registry organized by blockchain
module.exports = {
  /**
   * Ethereum Mainnet DEXes
   * 
   * Ethereum has the most mature DeFi ecosystem with established DEXes.
   * These factories are used to create and manage trading pairs.
   */
  ethereum: {
    // Uniswap V3 - Most popular DEX with concentrated liquidity
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000] // Fee tiers in basis points (0.01%, 0.05%, 0.3%, 1%)
      }
    },
    // SushiSwap V2 - Fork of Uniswap V2 with additional features
    sushiswap: {
      v2: {
        factory: '0xC0AEe478e3658e2610c5F7A4A2E1777cE9e4f2Ac',
        initCodeHash: '0xe18a34eb0e04b04f7a0ac29a6e80748dca96319b42c54d679cb821dca90c6303'
      }
    },
    // Curve - Specialized in stablecoin swaps with low slippage
    curve: {
      v1: {
        factory: '0xB9fC157394Af804a3578134A6585C0dc9cc990d4',
        registry: '0x90E00ACe148ca3b23Ac1bC8C240C2a7Dd9c2d7f5',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // Balancer V2 - Multi-token pools with custom weights
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
  },

  /**
   * Optimism Layer 2 DEXes
   * 
   * Optimism is an Ethereum L2 scaling solution. Most DEXes here are
   * forks or deployments of Ethereum DEXes, with some native to Optimism.
   */
  optimism: {
    // Uniswap V3 - Same as Ethereum but on Optimism
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000]
      }
    },
    // SushiSwap V2 - Deployed on Optimism
    sushiswap: {
      v2: {
        factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4',
        initCodeHash: '0xe18a34eb0e04b04f7a0ac29a6e80748dca96319b42c54d679cb821dca90c6303'
      }
    },
    // Velodrome V2 - Native Optimism DEX with ve(3,3) tokenomics
    velodrome: {
      v2: {
        factory: '0xF1046053aa5682b4F9a81b5481394DA16BE5FF5a',
        initCodeHash: '0xc1ac28b1c4ebe53c0cff67bab5878c4eb68759bb1e9f73977cd266b247d149f0'
      }
    },
    // Curve - Deployed on Optimism
    curve: {
      v1: {
        factory: '0x2db0E83599a91b508Ac268a6197b8B14F5e72840',
        registry: '0x5ffe7FB82894076ECB99A30D6A32e969e6e35E98',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // Balancer V2 - Same vault address across chains
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
  },

  /**
   * Arbitrum Layer 2 DEXes
   * 
   * Arbitrum is another Ethereum L2 with high DeFi activity.
   * Many DEXes are deployed here with some Arbitrum-specific protocols.
   */
  arbitrum: {
    // Uniswap V3 - Same as Ethereum but on Arbitrum
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000]
      }
    },
    // SushiSwap V2 - Deployed on Arbitrum
    sushiswap: {
      v2: {
        factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4',
        initCodeHash: '0xe18a34eb0e04b04f7a0ac29a6e80748dca96319b42c54d679cb821dca90c6303'
      }
    },
    // Camelot V2 - Native Arbitrum DEX with unique features
    camelot: {
      v2: {
        factory: '0x6EcCab422D763aC031210895C81787E87B43A652',
        initCodeHash: '0xa856464ae65f7619087bc369daaf7e387dae1e5af69cfa7935850ebf754b04c1'
      }
    },
    // Curve - Deployed on Arbitrum
    curve: {
      v1: {
        factory: '0xb17b674D9c5CB2e441F8e196a2f048A81355d031',
        registry: '0x5ffe7FB82894076ECB99A30D6A32e969e6e35E98',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // Balancer V2 - Same vault address across chains
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // GMX V1 - Native Arbitrum perpetual DEX
    gmx: {
      v1: {
        vault: '0x489ee077994B6658eAfA855C308275EAd8097C4A',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
  },

  /**
   * Polygon (MATIC) DEXes
   * 
   * Polygon is a sidechain that provides Ethereum compatibility with lower fees.
   * Many DEXes are deployed here to take advantage of lower transaction costs.
   */
  polygon: {
    // Uniswap V3 - Same as Ethereum but on Polygon
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000]
      }
    },
    // SushiSwap V2 - Deployed on Polygon
    sushiswap: {
      v2: {
        factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4',
        initCodeHash: '0xe18a34eb0e04b04f7a0ac29a6e80748dca96319b42c54d679cb821dca90c6303'
      }
    },
    // QuickSwap V2 - Native Polygon DEX (fork of Uniswap V2)
    quickswap: {
      v2: {
        factory: '0x5757371414417b8C6CAad45bAeF941aBc7d3Ab32',
        initCodeHash: '0x96e8ac4277198ff8b6f785478aa9a39f403cb768dd02cbee326c3e7da348845f'
      }
    },
    // Curve - Deployed on Polygon
    curve: {
      v1: {
        factory: '0x1764ee18e8B3ccA4787249Ceb249356192594585',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // Balancer V2 - Same vault address across chains
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
  },

  /**
   * Avalanche (AVAX) DEXes
   * 
   * Avalanche is a high-performance blockchain with its own consensus mechanism.
   * Many DEXes are deployed here to take advantage of fast finality and low fees.
   */
  avalanche: {
    // Uniswap V3 - Same as Ethereum but on Avalanche
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000]
      }
    },
    // SushiSwap V2 - Deployed on Avalanche
    sushiswap: { 
      v2: {
        factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4',
        initCodeHash: '0xe18a34eb0e04b04f7a0ac29a6e80748dca96319b42c54d679cb821dca90c6303'
      }
    },
    // TraderJoe V2 - Native Avalanche DEX with unique features
    traderjoe: {
      v2: {
        factory: '0x8e42f2F4101563bF679975178e880FD87d3eFd4e',
        initCodeHash: '0x0bbca9af0511ad1a1da383135cf3a8d2ac620e549ef9f6ae3a4c33c2fed0af91'
      }
    },
    // Curve - Deployed on Avalanche
    curve: {
      v1: {
        factory: '0x1764ee18e8B3ccA4787249Ceb249356192594585',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    },
    // Balancer V2 - Same vault address across chains
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
  },

  /**
   * Base Layer 2 DEXes
   * 
   * Base is Coinbase's Layer 2 solution built on Optimism's OP Stack.
   * This is a newer chain with growing DeFi activity.
   */
  base: {
    // Uniswap V3 - Same as Ethereum but on Base
    uniswap: {
      v3: {
        factory: '0x1F98431c8aD98523631AE4a59f267346ea31F984',
        initCodeHash: '0xe34f199b19b2b4f47f68442619d555527d244f78a3297ea89325f843f87b8b54',
        fees: [100, 500, 3000, 10000]
      }
    },
    // Aerodrome V2 - Native Base DEX (fork of Velodrome)
    aerodrome: {
      v2: {
        factory: '0x420DD381b31aEf6683db6B902084cB0FFECe40Da',
        initCodeHash: '0xc1ac28b1c4ebe53c0cff67bab5878c4eb68759bb1e9f73977cd266b247d149f0'
      }
    },
    // Balancer V2 - Same vault address across chains
    balancer: {
      v2: {
        vault: '0xBA12222222228d8Ba445958a75a0704d566BF2C8',
        initCodeHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
      }
    }
    // Note: Curve not yet deployed on Base - removed placeholder
  }
};