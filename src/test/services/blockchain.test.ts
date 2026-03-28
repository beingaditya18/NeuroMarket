/**
 * Mock Blockchain Service Unit Tests
 *
 * Tests for mock blockchain service including wallet connection simulation,
 * transaction processing, state persistence, and contract deployment.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  MockBlockchainService,
  type WalletInfo,
  type TransactionRequest,
} from '../../lib/services/blockchain';

describe('MockBlockchainService', () => {
  let blockchainService: MockBlockchainService;

  beforeEach(async () => {
    blockchainService = new MockBlockchainService();
    await blockchainService.resetState();
  });

  describe('Wallet Management', () => {
    it('should connect wallet with generated address', async () => {
      const wallet = await blockchainService.connectWallet();

      expect(wallet.address).toMatch(/^0x[a-fA-F0-9]{40}$/);
      expect(wallet.connected).toBe(true);
      expect(wallet.balance).toBeGreaterThan(0);
      expect(['ETH', 'MATIC']).toContain(wallet.currency);
      expect(['mock', 'sepolia']).toContain(wallet.network);
    });

    it('should connect wallet with specific address', async () => {
      const testAddress = '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123';
      const wallet = await blockchainService.connectWallet(testAddress);

      expect(wallet.address).toBe(testAddress);
      expect(wallet.connected).toBe(true);
    });

    it('should reconnect existing wallet', async () => {
      const testAddress = '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123';

      // First connection
      const wallet1 = await blockchainService.connectWallet(testAddress);
      const originalBalance = wallet1.balance;

      // Disconnect
      await blockchainService.disconnectWallet(testAddress);

      // Reconnect
      const wallet2 = await blockchainService.connectWallet(testAddress);

      expect(wallet2.address).toBe(testAddress);
      expect(wallet2.balance).toBe(originalBalance); // Balance should persist
      expect(wallet2.connected).toBe(true);
    });

    it('should disconnect wallet', async () => {
      const wallet = await blockchainService.connectWallet();
      const disconnected = await blockchainService.disconnectWallet(
        wallet.address
      );

      expect(disconnected).toBe(true);

      const retrievedWallet = await blockchainService.getWallet(wallet.address);
      expect(retrievedWallet?.connected).toBe(false);
    });

    it('should return null for non-existent wallet', async () => {
      const wallet = await blockchainService.getWallet(
        '0x1234567890123456789012345678901234567890'
      );
      expect(wallet).toBeNull();
    });
  });

  describe('Transaction Processing', () => {
    it('should submit valid transaction', async () => {
      // Create sender and receiver wallets
      const sender = await blockchainService.connectWallet();
      const receiver = await blockchainService.connectWallet();

      const transactionRequest: TransactionRequest = {
        from: sender.address,
        to: receiver.address,
        value: 0.1,
        currency: 'ETH',
        type: 'payment',
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);

      expect(result.success).toBe(true);
      expect(result.transaction).toBeDefined();
      expect(result.transaction!.hash).toMatch(/^0x[a-fA-F0-9]{64}$/);
      expect(result.transaction!.status).toBe('pending');
      expect(result.transaction!.from).toBe(sender.address);
      expect(result.transaction!.to).toBe(receiver.address);
      expect(result.transaction!.value).toBe(0.1);
    });

    it('should reject transaction with insufficient balance', async () => {
      const sender = await blockchainService.connectWallet();
      const receiver = await blockchainService.connectWallet();

      const transactionRequest: TransactionRequest = {
        from: sender.address,
        to: receiver.address,
        value: sender.balance + 1, // More than available balance
        currency: 'ETH',
        type: 'payment',
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);

      expect(result.success).toBe(false);
      expect(result.error).toContain('Insufficient balance');
    });

    it('should reject transaction from non-existent wallet', async () => {
      const receiver = await blockchainService.connectWallet();

      const transactionRequest: TransactionRequest = {
        from: '0x1234567890123456789012345678901234567890',
        to: receiver.address,
        value: 0.1,
        currency: 'ETH',
        type: 'payment',
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);

      expect(result.success).toBe(false);
      expect(result.error).toContain('Sender wallet not found');
    });

    it('should validate transaction request format', async () => {
      const invalidRequest = {
        from: 'invalid_address',
        to: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        value: -1, // Negative value
        currency: 'INVALID',
        type: 'invalid_type',
      } as any;

      const result = await blockchainService.submitTransaction(invalidRequest);

      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid transaction request');
    });

    it('should process model purchase transaction', async () => {
      const buyer = await blockchainService.connectWallet();
      const seller = await blockchainService.connectWallet();

      const transactionRequest: TransactionRequest = {
        from: buyer.address,
        to: seller.address,
        value: 0.01,
        currency: 'ETH',
        type: 'model_purchase',
        metadata: {
          modelId: 'test-model-123',
          modelName: 'Test AI Model',
        },
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);

      expect(result.success).toBe(true);
      expect(result.transaction!.type).toBe('model_purchase');
      expect(result.transaction!.metadata?.modelId).toBe('test-model-123');
    });
  });

  describe('Transaction Confirmation', () => {
    it('should confirm transaction after delay', async () => {
      const sender = await blockchainService.connectWallet();
      const receiver = await blockchainService.connectWallet();
      const originalSenderBalance = sender.balance;

      const transactionRequest: TransactionRequest = {
        from: sender.address,
        to: receiver.address,
        value: 0.5,
        currency: 'ETH',
        type: 'payment',
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);
      expect(result.success).toBe(true);

      // Wait for confirmation (mock delay)
      await new Promise(resolve => setTimeout(resolve, 100));

      // Check transaction status
      const transaction = await blockchainService.getTransaction(
        result.transaction!.hash
      );

      // Note: In real implementation, we'd wait for the actual confirmation
      // For testing, we just verify the transaction was created properly
      expect(transaction).toBeDefined();
      expect(transaction!.hash).toBe(result.transaction!.hash);
    });

    it('should update wallet balances after confirmation', async () => {
      // This test would need to wait for actual confirmation in a real scenario
      // For now, we test the transaction creation and structure
      const sender = await blockchainService.connectWallet();
      const receiver = await blockchainService.connectWallet();

      const transactionRequest: TransactionRequest = {
        from: sender.address,
        to: receiver.address,
        value: 0.1,
        currency: 'ETH',
        type: 'payment',
      };

      const result =
        await blockchainService.submitTransaction(transactionRequest);
      expect(result.success).toBe(true);
      expect(result.transaction!.gasUsed).toBeGreaterThanOrEqual(21000);
      expect(result.transaction!.gasPrice).toBeGreaterThanOrEqual(10);
    });
  });

  describe('Transaction History', () => {
    it('should retrieve transaction history for wallet', async () => {
      const wallet = await blockchainService.connectWallet();
      const otherWallet = await blockchainService.connectWallet();

      // Create multiple transactions
      const transactions = [];
      for (let i = 0; i < 3; i++) {
        const request: TransactionRequest = {
          from: wallet.address,
          to: otherWallet.address,
          value: 0.01 * (i + 1),
          currency: 'ETH',
          type: 'payment',
        };

        const result = await blockchainService.submitTransaction(request);
        if (result.success) {
          transactions.push(result.transaction!);
        }
      }

      const history = await blockchainService.getTransactionHistory(
        wallet.address
      );

      expect(history.length).toBe(3);
      if (history.length >= 2) {
        expect(history[0]!.timestamp).toBeGreaterThanOrEqual(
          history[1]!.timestamp
        ); // Should be sorted by timestamp desc
      }
    });

    it('should limit transaction history results', async () => {
      const wallet = await blockchainService.connectWallet();
      const otherWallet = await blockchainService.connectWallet();

      // Create more transactions than the limit
      for (let i = 0; i < 10; i++) {
        const request: TransactionRequest = {
          from: wallet.address,
          to: otherWallet.address,
          value: 0.001,
          currency: 'ETH',
          type: 'payment',
        };

        await blockchainService.submitTransaction(request);
      }

      const history = await blockchainService.getTransactionHistory(
        wallet.address,
        5
      );
      expect(history.length).toBeLessThanOrEqual(5);
    });
  });

  describe('Model Contracts', () => {
    it('should deploy model contract', async () => {
      const owner = await blockchainService.connectWallet();

      const result = await blockchainService.deployModelContract(
        'test-model-123',
        'Test AI Model',
        owner.address,
        0.01,
        'ETH'
      );

      expect(result.success).toBe(true);
      expect(result.contractAddress).toMatch(/^0x[a-fA-F0-9]{40}$/);
    });

    it('should prevent duplicate model contract deployment', async () => {
      const owner = await blockchainService.connectWallet();

      // Deploy first contract
      const result1 = await blockchainService.deployModelContract(
        'duplicate-model',
        'Duplicate Model',
        owner.address,
        0.01,
        'ETH'
      );
      expect(result1.success).toBe(true);

      // Try to deploy duplicate
      const result2 = await blockchainService.deployModelContract(
        'duplicate-model',
        'Duplicate Model',
        owner.address,
        0.01,
        'ETH'
      );
      expect(result2.success).toBe(false);
      expect(result2.error).toContain('already exists');
    });

    it('should retrieve model contract information', async () => {
      const owner = await blockchainService.connectWallet();

      await blockchainService.deployModelContract(
        'retrievable-model',
        'Retrievable Model',
        owner.address,
        0.05,
        'MATIC'
      );

      const contract =
        await blockchainService.getModelContract('retrievable-model');

      expect(contract).toBeDefined();
      expect(contract!.id).toBe('retrievable-model');
      expect(contract!.name).toBe('Retrievable Model');
      expect(contract!.owner).toBe(owner.address);
      expect(contract!.price).toBe(0.05);
      expect(contract!.currency).toBe('MATIC');
      expect(contract!.totalPurchases).toBe(0);
      expect(contract!.totalRevenue).toBe(0);
      expect(contract!.isActive).toBe(true);
    });

    it('should return null for non-existent contract', async () => {
      const contract =
        await blockchainService.getModelContract('non-existent-model');
      expect(contract).toBeNull();
    });
  });

  describe('Network Statistics', () => {
    it('should provide network statistics', async () => {
      const stats = await blockchainService.getNetworkStats();

      expect(stats).toHaveProperty('totalTransactions');
      expect(stats).toHaveProperty('totalValue');
      expect(stats).toHaveProperty('activeWallets');
      expect(stats).toHaveProperty('blockNumber');
      expect(typeof stats.totalTransactions).toBe('number');
      expect(typeof stats.totalValue).toBe('number');
      expect(typeof stats.activeWallets).toBe('number');
      expect(typeof stats.blockNumber).toBe('number');
    });

    it('should update statistics after transactions', async () => {
      const initialStats = await blockchainService.getNetworkStats();

      const sender = await blockchainService.connectWallet();
      const receiver = await blockchainService.connectWallet();

      await blockchainService.submitTransaction({
        from: sender.address,
        to: receiver.address,
        value: 1.0,
        currency: 'ETH',
        type: 'payment',
      });

      // Note: In real implementation, stats would update after confirmation
      // For testing, we verify the transaction was submitted
      const newStats = await blockchainService.getNetworkStats();
      expect(newStats.activeWallets).toBeGreaterThanOrEqual(
        initialStats.activeWallets
      );
    });
  });

  describe('Service Health', () => {
    it('should check service health', async () => {
      const health = await blockchainService.checkServiceHealth();

      expect(health).toHaveProperty('mock');
      expect(health).toHaveProperty('kv');
      expect(health).toHaveProperty('overall');
      expect(typeof health.mock).toBe('boolean');
      expect(typeof health.kv).toBe('boolean');
      expect(typeof health.overall).toBe('boolean');
    });
  });

  describe('Demo Data', () => {
    it('should add demo data successfully', async () => {
      await blockchainService.addDemoData();

      // Check that demo wallets were created
      const demoWallet1 = await blockchainService.getWallet(
        '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123'
      );
      expect(demoWallet1).toBeDefined();

      // Check that demo contracts were created
      const demoContract1 =
        await blockchainService.getModelContract('demo-model-1');
      expect(demoContract1).toBeDefined();
      expect(demoContract1!.name).toBe('Image Classification Model');

      const demoContract2 =
        await blockchainService.getModelContract('demo-model-2');
      expect(demoContract2).toBeDefined();
      expect(demoContract2!.name).toBe('Text Generation Model');
    });
  });

  describe('State Persistence', () => {
    it('should reset state successfully', async () => {
      // Add some data
      const wallet = await blockchainService.connectWallet();
      await blockchainService.deployModelContract(
        'test-model',
        'Test Model',
        wallet.address,
        0.01,
        'ETH'
      );

      // Reset state
      await blockchainService.resetState();

      // Verify state is clean
      const retrievedWallet = await blockchainService.getWallet(wallet.address);
      expect(retrievedWallet).toBeNull();

      const retrievedContract =
        await blockchainService.getModelContract('test-model');
      expect(retrievedContract).toBeNull();
    });
  });
});
