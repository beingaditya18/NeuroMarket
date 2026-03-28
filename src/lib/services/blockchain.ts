/**
 * Mock Blockchain Service
 *
 * Implements mock blockchain service for development/demo with state persistence
 * using Vercel KV, wallet connection simulation, and transaction simulation
 * with realistic responses.
 *
 * Requirements: 4.1, 4.2, 4.4, 4.6
 */

import { z } from 'zod';

// Types and interfaces
export interface WalletInfo {
  address: string;
  balance: number;
  currency: 'ETH' | 'MATIC';
  network: 'mainnet' | 'sepolia' | 'mumbai' | 'mock';
  connected: boolean;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: number;
  currency: 'ETH' | 'MATIC';
  type: 'payment' | 'model_purchase' | 'model_usage' | 'withdrawal';
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: number;
  blockNumber?: number;
  gasUsed?: number;
  gasPrice?: number;
  metadata?: {
    modelId?: string;
    modelName?: string;
    usageCount?: number;
  };
}

export interface BlockchainState {
  wallets: Map<string, WalletInfo>;
  transactions: Map<string, Transaction>;
  modelContracts: Map<string, ModelContract>;
  blockNumber: number;
  networkStats: {
    totalTransactions: number;
    totalValue: number;
    activeWallets: number;
  };
}

export interface ModelContract {
  id: string;
  name: string;
  owner: string;
  price: number;
  currency: 'ETH' | 'MATIC';
  totalPurchases: number;
  totalRevenue: number;
  isActive: boolean;
  createdAt: number;
}

export interface TransactionRequest {
  from: string;
  to: string;
  value: number;
  currency: 'ETH' | 'MATIC';
  type: Transaction['type'];
  metadata?: Transaction['metadata'];
}

export interface TransactionResult {
  success: boolean;
  transaction?: Transaction;
  error?: string;
}

// Validation schemas
const WalletInfoSchema = z.object({
  address: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  balance: z.number().min(0),
  currency: z.enum(['ETH', 'MATIC']),
  network: z.enum(['mainnet', 'sepolia', 'mumbai', 'mock']),
  connected: z.boolean(),
});

const TransactionRequestSchema = z.object({
  from: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  to: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  value: z.number().min(0),
  currency: z.enum(['ETH', 'MATIC']),
  type: z.enum(['payment', 'model_purchase', 'model_usage', 'withdrawal']),
  metadata: z
    .object({
      modelId: z.string().optional(),
      modelName: z.string().optional(),
      usageCount: z.number().optional(),
    })
    .optional(),
});

/**
 * Mock Blockchain Service for development and demo purposes
 * Simulates blockchain functionality with realistic responses and state persistence
 */
export class MockBlockchainService {
  private state: BlockchainState;
  private kvClient: any = null;
  private readonly STORAGE_KEY = 'neuromarket:blockchain:state';
  private readonly DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
  private readonly MOCK_ENABLED =
    process.env.NEXT_PUBLIC_MOCK_BLOCKCHAIN === 'true';

  constructor() {
    this.state = this.initializeState();
    this.initializeKVClient();
    this.loadPersistedState();
  }

  /**
   * Initialize default blockchain state
   */
  private initializeState(): BlockchainState {
    return {
      wallets: new Map(),
      transactions: new Map(),
      modelContracts: new Map(),
      blockNumber: 1000000, // Start with realistic block number
      networkStats: {
        totalTransactions: 0,
        totalValue: 0,
        activeWallets: 0,
      },
    };
  }

  /**
   * Initialize Vercel KV client for state persistence
   */
  private async initializeKVClient() {
    try {
      if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
        const { kv } = await import('@vercel/kv');
        this.kvClient = kv;
      }
    } catch (error) {
      console.warn(
        'KV client initialization failed, using in-memory storage:',
        error
      );
    }
  }

  /**
   * Load persisted state from Vercel KV
   */
  private async loadPersistedState() {
    if (!this.kvClient) return;

    try {
      const persistedData = await this.kvClient.get(this.STORAGE_KEY);
      if (persistedData) {
        // Restore state from persisted data
        const data = JSON.parse(persistedData);
        this.state.blockNumber = data.blockNumber || this.state.blockNumber;
        this.state.networkStats = {
          ...this.state.networkStats,
          ...data.networkStats,
        };

        // Restore wallets
        if (data.wallets) {
          Object.entries(data.wallets).forEach(
            ([address, wallet]: [string, any]) => {
              this.state.wallets.set(address, wallet);
            }
          );
        }

        // Restore transactions
        if (data.transactions) {
          Object.entries(data.transactions).forEach(
            ([hash, tx]: [string, any]) => {
              this.state.transactions.set(hash, tx);
            }
          );
        }

        // Restore model contracts
        if (data.modelContracts) {
          Object.entries(data.modelContracts).forEach(
            ([id, contract]: [string, any]) => {
              this.state.modelContracts.set(id, contract);
            }
          );
        }
      }
    } catch (error) {
      console.warn('Failed to load persisted blockchain state:', error);
    }
  }

  /**
   * Persist current state to Vercel KV
   */
  private async persistState() {
    if (!this.kvClient) return;

    try {
      const dataToStore = {
        blockNumber: this.state.blockNumber,
        networkStats: this.state.networkStats,
        wallets: Object.fromEntries(this.state.wallets),
        transactions: Object.fromEntries(this.state.transactions),
        modelContracts: Object.fromEntries(this.state.modelContracts),
        lastUpdated: Date.now(),
      };

      await this.kvClient.set(this.STORAGE_KEY, JSON.stringify(dataToStore), {
        ex: 86400, // Expire after 24 hours
      });
    } catch (error) {
      console.warn('Failed to persist blockchain state:', error);
    }
  }

  /**
   * Generate realistic mock wallet address
   */
  private generateWalletAddress(): string {
    const chars = '0123456789abcdef';
    let address = '0x';
    for (let i = 0; i < 40; i++) {
      address += chars[Math.floor(Math.random() * chars.length)];
    }
    return address;
  }

  /**
   * Generate realistic transaction hash
   */
  private generateTransactionHash(): string {
    const chars = '0123456789abcdef';
    let hash = '0x';
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
  }

  /**
   * Simulate wallet connection
   */
  async connectWallet(requestedAddress?: string): Promise<WalletInfo> {
    const address = requestedAddress || this.generateWalletAddress();

    // Check if wallet already exists
    let wallet = this.state.wallets.get(address);

    if (!wallet) {
      // Create new wallet with random balance
      wallet = {
        address,
        balance: Math.random() * 10 + 0.1, // 0.1 to 10.1 ETH/MATIC
        currency: Math.random() > 0.5 ? 'ETH' : 'MATIC',
        network: this.DEMO_MODE ? 'mock' : 'sepolia',
        connected: true,
      };

      this.state.wallets.set(address, wallet);
      this.state.networkStats.activeWallets++;
    } else {
      wallet.connected = true;
    }

    await this.persistState();
    return { ...wallet };
  }

  /**
   * Disconnect wallet
   */
  async disconnectWallet(address: string): Promise<boolean> {
    const wallet = this.state.wallets.get(address);
    if (wallet) {
      wallet.connected = false;
      await this.persistState();
      return true;
    }
    return false;
  }

  /**
   * Get wallet information
   */
  async getWallet(address: string): Promise<WalletInfo | null> {
    const wallet = this.state.wallets.get(address);
    return wallet ? { ...wallet } : null;
  }

  /**
   * Submit transaction with realistic simulation
   */
  async submitTransaction(
    request: TransactionRequest
  ): Promise<TransactionResult> {
    try {
      // Validate request
      const validation = TransactionRequestSchema.safeParse(request);
      if (!validation.success) {
        return {
          success: false,
          error: `Invalid transaction request: ${validation.error.message}`,
        };
      }

      // Check if sender wallet exists and has sufficient balance
      const senderWallet = this.state.wallets.get(request.from);
      if (!senderWallet) {
        return {
          success: false,
          error: 'Sender wallet not found',
        };
      }

      if (senderWallet.balance < request.value) {
        return {
          success: false,
          error: 'Insufficient balance',
        };
      }

      // Create transaction
      const transaction: Transaction = {
        hash: this.generateTransactionHash(),
        from: request.from,
        to: request.to,
        value: request.value,
        currency: request.currency,
        type: request.type,
        status: 'pending',
        timestamp: Date.now(),
        blockNumber: this.state.blockNumber + 1,
        gasUsed: Math.floor(Math.random() * 50000) + 21000, // 21k to 71k gas
        gasPrice: Math.floor(Math.random() * 50) + 10, // 10 to 60 gwei
        ...(request.metadata && { metadata: request.metadata }),
      };

      // Store transaction
      this.state.transactions.set(transaction.hash, transaction);

      // Simulate network delay and confirmation
      setTimeout(
        async () => {
          await this.confirmTransaction(transaction.hash);
        },
        Math.random() * 5000 + 1000
      ); // 1-6 seconds delay

      return {
        success: true,
        transaction: { ...transaction },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Transaction failed',
      };
    }
  }

  /**
   * Confirm pending transaction
   */
  private async confirmTransaction(hash: string) {
    const transaction = this.state.transactions.get(hash);
    if (!transaction || transaction.status !== 'pending') return;

    // Simulate 95% success rate
    const success = Math.random() > 0.05;

    if (success) {
      transaction.status = 'confirmed';
      transaction.blockNumber = ++this.state.blockNumber;

      // Update wallet balances
      const senderWallet = this.state.wallets.get(transaction.from);
      const receiverWallet = this.state.wallets.get(transaction.to);

      if (senderWallet) {
        senderWallet.balance -= transaction.value;
      }

      if (receiverWallet) {
        receiverWallet.balance += transaction.value;
      } else {
        // Create receiver wallet if it doesn't exist
        const newWallet: WalletInfo = {
          address: transaction.to,
          balance: transaction.value,
          currency: transaction.currency,
          network: 'mock',
          connected: false,
        };
        this.state.wallets.set(transaction.to, newWallet);
      }

      // Update network stats
      this.state.networkStats.totalTransactions++;
      this.state.networkStats.totalValue += transaction.value;

      // Handle model-specific transactions
      if (
        transaction.type === 'model_purchase' &&
        transaction.metadata?.modelId
      ) {
        const contract = this.state.modelContracts.get(
          transaction.metadata.modelId
        );
        if (contract) {
          contract.totalPurchases++;
          contract.totalRevenue += transaction.value;
        }
      }
    } else {
      transaction.status = 'failed';
    }

    await this.persistState();
  }

  /**
   * Get transaction by hash
   */
  async getTransaction(hash: string): Promise<Transaction | null> {
    const transaction = this.state.transactions.get(hash);
    return transaction ? { ...transaction } : null;
  }

  /**
   * Get transaction history for wallet
   */
  async getTransactionHistory(
    address: string,
    limit = 50
  ): Promise<Transaction[]> {
    const transactions = Array.from(this.state.transactions.values())
      .filter(tx => tx.from === address || tx.to === address)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);

    return transactions.map(tx => ({ ...tx }));
  }

  /**
   * Deploy model contract (simulation)
   */
  async deployModelContract(
    modelId: string,
    name: string,
    owner: string,
    price: number,
    currency: 'ETH' | 'MATIC'
  ): Promise<{ success: boolean; contractAddress?: string; error?: string }> {
    try {
      if (this.state.modelContracts.has(modelId)) {
        return {
          success: false,
          error: 'Model contract already exists',
        };
      }

      const contract: ModelContract = {
        id: modelId,
        name,
        owner,
        price,
        currency,
        totalPurchases: 0,
        totalRevenue: 0,
        isActive: true,
        createdAt: Date.now(),
      };

      this.state.modelContracts.set(modelId, contract);
      await this.persistState();

      return {
        success: true,
        contractAddress: this.generateWalletAddress(), // Mock contract address
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error ? error.message : 'Contract deployment failed',
      };
    }
  }

  /**
   * Get model contract information
   */
  async getModelContract(modelId: string): Promise<ModelContract | null> {
    const contract = this.state.modelContracts.get(modelId);
    return contract ? { ...contract } : null;
  }

  /**
   * Get network statistics
   */
  async getNetworkStats(): Promise<
    BlockchainState['networkStats'] & { blockNumber: number }
  > {
    return {
      ...this.state.networkStats,
      blockNumber: this.state.blockNumber,
    };
  }

  /**
   * Check service health
   */
  async checkServiceHealth(): Promise<{
    mock: boolean;
    kv: boolean;
    overall: boolean;
  }> {
    const mock = this.MOCK_ENABLED;
    const kv = !!this.kvClient;

    return {
      mock,
      kv,
      overall: mock, // Mock service is always available when enabled
    };
  }

  /**
   * Reset blockchain state (useful for testing)
   */
  async resetState(): Promise<void> {
    this.state = this.initializeState();
    if (this.kvClient) {
      try {
        await this.kvClient.del(this.STORAGE_KEY);
      } catch (error) {
        console.warn('Failed to clear persisted state:', error);
      }
    }
  }

  /**
   * Add demo data for testing
   */
  async addDemoData(): Promise<void> {
    // Create demo wallets
    const demoWallets = [
      '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
      '0x8ba1f109551bD432803012645Hac136c0532925a',
      '0x1234567890123456789012345678901234567890',
    ] as const;

    for (const address of demoWallets) {
      await this.connectWallet(address);
    }

    // Create demo model contracts
    await this.deployModelContract(
      'demo-model-1',
      'Image Classification Model',
      demoWallets[0]!,
      0.01,
      'ETH'
    );

    await this.deployModelContract(
      'demo-model-2',
      'Text Generation Model',
      demoWallets[1]!,
      0.005,
      'MATIC'
    );

    // Create demo transactions
    await this.submitTransaction({
      from: demoWallets[0]!,
      to: demoWallets[1]!,
      value: 0.01,
      currency: 'ETH',
      type: 'model_purchase',
      metadata: {
        modelId: 'demo-model-2',
        modelName: 'Text Generation Model',
      },
    });
  }
}

// Export singleton instance
export const blockchainService = new MockBlockchainService();
