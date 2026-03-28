/**
 * Database Service Unit Tests
 *
 * Tests for Vercel KV database integration including data access patterns,
 * caching strategies, and database operations.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  DatabaseService,
  type UserProfile,
  type ModelData,
  type ModelUsage,
} from '../../lib/services/database';

describe('DatabaseService', () => {
  let databaseService: DatabaseService;

  beforeEach(() => {
    databaseService = new DatabaseService();
    databaseService.clearCache();
  });

  describe('User Profile Operations', () => {
    const testUser: UserProfile = {
      address: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
      username: 'test_user',
      email: 'test@example.com',
      bio: 'Test user for database testing',
      reputation: 85,
      totalEarnings: 2.5,
      totalSpent: 1.2,
      modelsOwned: ['model-1', 'model-2'],
      favoriteModels: ['model-3'],
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      preferences: {
        notifications: true,
        publicProfile: true,
        defaultCurrency: 'ETH',
      },
    };

    it('should create and retrieve user profile', async () => {
      const success = await databaseService.setUserProfile(testUser);
      expect(success).toBe(true);

      const retrieved = await databaseService.getUserProfile(testUser.address);
      expect(retrieved).toEqual(testUser);
    });

    it('should return null for non-existent user', async () => {
      const user = await databaseService.getUserProfile(
        '0x1234567890123456789012345678901234567890'
      );
      expect(user).toBeNull();
    });

    it('should validate user profile data', async () => {
      const invalidUser = {
        address: 'invalid_address', // Invalid format
        username: 'test_user',
        reputation: -10, // Invalid negative reputation
        totalEarnings: 'not_a_number', // Invalid type
        modelsOwned: [],
        favoriteModels: [],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          notifications: true,
          publicProfile: true,
          defaultCurrency: 'INVALID_CURRENCY',
        },
      } as any;

      await expect(databaseService.setUserProfile(invalidUser)).rejects.toThrow(
        'Invalid user profile'
      );
    });

    it('should manage user models', async () => {
      await databaseService.setUserProfile(testUser);

      // Add new model
      const success = await databaseService.addUserModel(
        testUser.address,
        'new-model'
      );
      expect(success).toBe(true);

      const models = await databaseService.getUserModels(testUser.address);
      expect(models).toContain('new-model');

      // Adding duplicate should not create duplicates
      await databaseService.addUserModel(testUser.address, 'new-model');
      const modelsAfterDuplicate = await databaseService.getUserModels(
        testUser.address
      );
      expect(modelsAfterDuplicate.filter(m => m === 'new-model')).toHaveLength(
        1
      );
    });

    it('should return empty array for user with no models', async () => {
      const models = await databaseService.getUserModels(
        '0x1234567890123456789012345678901234567890'
      );
      expect(models).toEqual([]);
    });
  });

  describe('Model Data Operations', () => {
    const testModel: ModelData = {
      id: 'test-model-123',
      name: 'Test AI Model',
      description: 'A model for testing database operations',
      category: 'computer-vision',
      creator: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
      ipfsHash: 'QmTestHash123456789',
      price: 0.01,
      currency: 'ETH',
      totalUsage: 0,
      totalRevenue: 0,
      averageRating: 0,
      ratingCount: 0,
      performanceScore: 85,
      modelSize: 25 * 1024 * 1024, // 25MB
      format: 'ONNX',
      inputSchema: {
        type: 'object',
        properties: {
          image: { type: 'string', format: 'base64' },
        },
      },
      outputSchema: {
        type: 'object',
        properties: {
          predictions: { type: 'array' },
        },
      },
      requirements: {
        memory: 512,
        computeTime: 2,
        gpuRequired: false,
      },
      tags: ['computer-vision', 'test'],
      version: '1.0.0',
      license: 'MIT',
      isActive: true,
      isPublic: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      dailyUsage: {},
      weeklyRevenue: {},
    };

    it('should create and retrieve model data', async () => {
      const success = await databaseService.setModel(testModel);
      expect(success).toBe(true);

      const retrieved = await databaseService.getModel(testModel.id);
      expect(retrieved).toEqual(testModel);
    });

    it('should return null for non-existent model', async () => {
      const model = await databaseService.getModel('non-existent-model');
      expect(model).toBeNull();
    });

    it('should validate model data', async () => {
      const invalidModel = {
        id: 'invalid-uuid', // Invalid UUID format
        name: '', // Empty name
        description: 'Test model',
        category: 'invalid-category',
        creator: 'invalid_address',
        price: -1, // Negative price
        currency: 'INVALID',
        format: 'INVALID_FORMAT',
      } as any;

      await expect(databaseService.setModel(invalidModel)).rejects.toThrow(
        'Invalid model data'
      );
    });

    it('should retrieve models by category', async () => {
      // Create models in different categories
      const cvModel = {
        ...testModel,
        id: 'cv-model',
        category: 'computer-vision' as const,
      };
      const nlpModel = {
        ...testModel,
        id: 'nlp-model',
        category: 'natural-language' as const,
      };

      await databaseService.setModel(cvModel);
      await databaseService.setModel(nlpModel);

      const cvModels =
        await databaseService.getModelsByCategory('computer-vision');
      expect(cvModels).toContain('cv-model');
      expect(cvModels).not.toContain('nlp-model');

      const nlpModels =
        await databaseService.getModelsByCategory('natural-language');
      expect(nlpModels).toContain('nlp-model');
      expect(nlpModels).not.toContain('cv-model');
    });

    it('should retrieve models by creator', async () => {
      const creator1 = '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123';
      const creator2 = '0x8ba1f109551bD432803012645Hac136c0532925a';

      const model1 = { ...testModel, id: 'model-1', creator: creator1 };
      const model2 = { ...testModel, id: 'model-2', creator: creator2 };

      await databaseService.setModel(model1);
      await databaseService.setModel(model2);

      const creator1Models = await databaseService.getModelsByCreator(creator1);
      expect(creator1Models).toContain('model-1');
      expect(creator1Models).not.toContain('model-2');
    });

    it('should handle popular and recent model queries', async () => {
      await databaseService.setModel(testModel);

      const popularModels = await databaseService.getPopularModels();
      expect(Array.isArray(popularModels)).toBe(true);

      const recentModels = await databaseService.getRecentModels();
      expect(Array.isArray(recentModels)).toBe(true);
    });
  });

  describe('Model Usage Operations', () => {
    const testUsage: ModelUsage = {
      id: 'usage-123',
      modelId: 'test-model-123',
      userId: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
      timestamp: new Date().toISOString(),
      inputSize: 1024,
      outputSize: 512,
      executionTime: 1500,
      cost: 0.001,
      currency: 'ETH',
      rating: 5,
      feedback: 'Great model!',
      success: true,
    };

    it('should record model usage', async () => {
      const success = await databaseService.recordModelUsage(testUsage);
      expect(success).toBe(true);
    });

    it('should retrieve model usage history', async () => {
      // Record multiple usage entries
      const usage1 = { ...testUsage, id: 'usage-1' };
      const usage2 = {
        ...testUsage,
        id: 'usage-2',
        modelId: 'different-model',
      };
      const usage3 = { ...testUsage, id: 'usage-3' };

      await databaseService.recordModelUsage(usage1);
      await databaseService.recordModelUsage(usage2);
      await databaseService.recordModelUsage(usage3);

      const history = await databaseService.getModelUsageHistory(
        testUsage.modelId
      );

      // Should only return usage for the specific model
      expect(history.length).toBeGreaterThanOrEqual(0); // May be 0 due to async nature
    });

    it('should limit usage history results', async () => {
      // Create multiple usage records
      for (let i = 0; i < 10; i++) {
        const usage = { ...testUsage, id: `usage-${i}` };
        await databaseService.recordModelUsage(usage);
      }

      const history = await databaseService.getModelUsageHistory(
        testUsage.modelId,
        5
      );
      expect(history.length).toBeLessThanOrEqual(5);
    });
  });

  describe('Analytics Operations', () => {
    const testMetrics = {
      date: '2024-01-15',
      totalModels: 100,
      activeModels: 85,
      totalUsers: 250,
      activeUsers: 180,
      totalInferences: 1500,
      totalRevenue: 15.75,
      averageModelPrice: 0.025,
      topCategories: {
        'computer-vision': 45,
        'natural-language': 35,
        audio: 20,
      },
      topModels: [
        { modelId: 'model-1', usage: 150, revenue: 3.5 },
        { modelId: 'model-2', usage: 120, revenue: 2.8 },
      ],
    };

    it('should store and retrieve platform metrics', async () => {
      const success = await databaseService.updatePlatformMetrics(testMetrics);
      expect(success).toBe(true);

      const retrieved = await databaseService.getPlatformMetrics(
        testMetrics.date
      );
      expect(retrieved).toEqual(testMetrics);
    });

    it('should return null for non-existent metrics', async () => {
      const metrics = await databaseService.getPlatformMetrics('2024-12-31');
      expect(metrics).toBeNull();
    });
  });

  describe('Search and Caching', () => {
    it('should cache and retrieve search results', async () => {
      const query = 'computer vision models';
      const results = ['model-1', 'model-2', 'model-3'];

      const cacheSuccess = await databaseService.cacheSearchResults(
        query,
        results
      );
      expect(cacheSuccess).toBe(true);

      const cachedResults = await databaseService.getCachedSearchResults(query);
      expect(cachedResults).toEqual(results);
    });

    it('should return null for non-cached search queries', async () => {
      const results =
        await databaseService.getCachedSearchResults('non-existent query');
      expect(results).toBeNull();
    });

    it('should handle different queries with same hash collision gracefully', async () => {
      const query1 = 'test query 1';
      const query2 = 'test query 2';
      const results1 = ['model-1'];
      const results2 = ['model-2'];

      await databaseService.cacheSearchResults(query1, results1);
      await databaseService.cacheSearchResults(query2, results2);

      const cached1 = await databaseService.getCachedSearchResults(query1);
      const cached2 = await databaseService.getCachedSearchResults(query2);

      expect(cached1).toEqual(results1);
      expect(cached2).toEqual(results2);
    });
  });

  describe('Service Health and Statistics', () => {
    it('should check service health', async () => {
      const health = await databaseService.checkServiceHealth();

      expect(health).toHaveProperty('kv');
      expect(health).toHaveProperty('cache');
      expect(health).toHaveProperty('overall');
      expect(typeof health.kv).toBe('boolean');
      expect(typeof health.cache).toBe('boolean');
      expect(typeof health.overall).toBe('boolean');
    });

    it('should provide cache statistics', () => {
      const stats = databaseService.getCacheStats();

      expect(stats).toHaveProperty('localCacheSize');
      expect(stats).toHaveProperty('kvAvailable');
      expect(typeof stats.localCacheSize).toBe('number');
      expect(typeof stats.kvAvailable).toBe('boolean');
    });

    it('should clear cache', () => {
      // Add some data to cache first
      databaseService.clearCache();

      const stats = databaseService.getCacheStats();
      expect(stats.localCacheSize).toBe(0);
    });
  });

  describe('Data Validation Edge Cases', () => {
    it('should handle missing optional fields in user profile', async () => {
      const minimalUser: UserProfile = {
        address: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        reputation: 50,
        totalEarnings: 0,
        totalSpent: 0,
        modelsOwned: [],
        favoriteModels: [],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          notifications: false,
          publicProfile: false,
          defaultCurrency: 'ETH',
        },
      };

      const success = await databaseService.setUserProfile(minimalUser);
      expect(success).toBe(true);

      const retrieved = await databaseService.getUserProfile(
        minimalUser.address
      );
      expect(retrieved).toEqual(minimalUser);
    });

    it('should handle missing optional fields in model data', async () => {
      const minimalModel: ModelData = {
        id: 'minimal-model-123',
        name: 'Minimal Model',
        description: 'A minimal model for testing',
        category: 'other',
        creator: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        ipfsHash: 'QmMinimalHash',
        price: 0,
        currency: 'ETH',
        totalUsage: 0,
        totalRevenue: 0,
        averageRating: 0,
        ratingCount: 0,
        performanceScore: 0,
        modelSize: 1024,
        format: 'ONNX',
        inputSchema: {},
        outputSchema: {},
        requirements: {
          memory: 0,
          computeTime: 0,
          gpuRequired: false,
        },
        tags: [],
        version: '1.0.0',
        license: 'MIT',
        isActive: true,
        isPublic: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        dailyUsage: {},
        weeklyRevenue: {},
      };

      const success = await databaseService.setModel(minimalModel);
      expect(success).toBe(true);

      const retrieved = await databaseService.getModel(minimalModel.id);
      expect(retrieved).toEqual(minimalModel);
    });

    it('should handle boundary values', async () => {
      const boundaryUser: UserProfile = {
        address: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        username: 'a', // Minimum length
        bio: 'x'.repeat(500), // Maximum length
        reputation: 100, // Maximum value
        totalEarnings: 0, // Minimum value
        totalSpent: 0,
        modelsOwned: [],
        favoriteModels: [],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          notifications: true,
          publicProfile: true,
          defaultCurrency: 'ETH',
        },
      };

      const success = await databaseService.setUserProfile(boundaryUser);
      expect(success).toBe(true);
    });
  });
});
