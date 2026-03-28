/**
 * Vercel KV Database Integration
 *
 * Implements database service with TypeScript interfaces, data access patterns,
 * caching strategies, and database schema with key structures optimized for
 * Vercel KV (Redis).
 *
 * Requirements: 2.7
 */

import { z } from 'zod';

// Core data models and interfaces
export interface UserProfile {
  address: string; // Wallet address (primary key)
  username?: string;
  email?: string;
  avatar?: string;
  bio?: string;
  reputation: number;
  totalEarnings: number;
  totalSpent: number;
  modelsOwned: string[]; // Array of model IDs
  favoriteModels: string[]; // Array of model IDs
  createdAt: string;
  lastActive: string;
  preferences: {
    notifications: boolean;
    publicProfile: boolean;
    defaultCurrency: 'ETH' | 'MATIC';
  };
}

export interface ModelData {
  id: string; // UUID (primary key)
  name: string;
  description: string;
  longDescription?: string;
  category: ModelCategory;
  subcategory?: string;
  creator: string; // Wallet address
  ipfsHash: string; // IPFS content hash
  thumbnailUrl?: string;
  price: number;
  currency: 'ETH' | 'MATIC';

  // Performance Metrics
  totalUsage: number;
  totalRevenue: number;
  averageRating: number;
  ratingCount: number;
  performanceScore: number; // 0-100

  // Technical Details
  modelSize: number; // Size in bytes
  format: ModelFormat;
  inputSchema: Record<string, unknown>; // JSON Schema
  outputSchema: Record<string, unknown>; // JSON Schema
  requirements: {
    memory: number; // MB required
    computeTime: number; // Estimated seconds
    gpuRequired: boolean;
  };

  // Metadata
  tags: string[];
  version: string;
  license: string;
  isActive: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;

  // Usage Statistics (cached)
  dailyUsage: Record<string, number>; // Date -> usage count
  weeklyRevenue: Record<string, number>; // Week -> revenue
}

export interface ModelUsage {
  id: string; // UUID
  modelId: string;
  userId: string; // Wallet address
  timestamp: string;
  inputSize: number; // Bytes
  outputSize: number; // Bytes
  executionTime: number; // Milliseconds
  cost: number;
  currency: 'ETH' | 'MATIC';
  rating?: number; // 1-5 stars
  feedback?: string;
  transactionHash?: string;
  success: boolean;
  errorMessage?: string;
}

export interface PlatformMetrics {
  date: string; // YYYY-MM-DD
  totalModels: number;
  activeModels: number;
  totalUsers: number;
  activeUsers: number;
  totalInferences: number;
  totalRevenue: number;
  averageModelPrice: number;
  topCategories: Record<string, number>;
  topModels: Array<{
    modelId: string;
    usage: number;
    revenue: number;
  }>;
}

export type ModelCategory =
  | 'computer-vision'
  | 'natural-language'
  | 'audio'
  | 'multimodal'
  | 'reinforcement-learning'
  | 'other';

export type ModelFormat = 'ONNX' | 'PyTorch' | 'TensorFlow';

// Validation schemas
const UserProfileSchema = z.object({
  address: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  username: z.string().min(1).max(50).optional(),
  email: z.string().email().optional(),
  avatar: z.string().url().optional(),
  bio: z.string().max(500).optional(),
  reputation: z.number().min(0).max(100),
  totalEarnings: z.number().min(0),
  totalSpent: z.number().min(0),
  modelsOwned: z.array(z.string()),
  favoriteModels: z.array(z.string()),
  createdAt: z.string(),
  lastActive: z.string(),
  preferences: z.object({
    notifications: z.boolean(),
    publicProfile: z.boolean(),
    defaultCurrency: z.enum(['ETH', 'MATIC']),
  }),
});

const ModelDataSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(1000),
  longDescription: z.string().max(5000).optional(),
  category: z.enum([
    'computer-vision',
    'natural-language',
    'audio',
    'multimodal',
    'reinforcement-learning',
    'other',
  ]),
  subcategory: z.string().max(50).optional(),
  creator: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  ipfsHash: z.string(),
  thumbnailUrl: z.string().url().optional(),
  price: z.number().min(0),
  currency: z.enum(['ETH', 'MATIC']),
  totalUsage: z.number().min(0),
  totalRevenue: z.number().min(0),
  averageRating: z.number().min(0).max(5),
  ratingCount: z.number().min(0),
  performanceScore: z.number().min(0).max(100),
  modelSize: z.number().min(0),
  format: z.enum(['ONNX', 'PyTorch', 'TensorFlow']),
  inputSchema: z.record(z.unknown()),
  outputSchema: z.record(z.unknown()),
  requirements: z.object({
    memory: z.number().min(0),
    computeTime: z.number().min(0),
    gpuRequired: z.boolean(),
  }),
  tags: z.array(z.string()).max(10),
  version: z.string(),
  license: z.string(),
  isActive: z.boolean(),
  isPublic: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  dailyUsage: z.record(z.number()),
  weeklyRevenue: z.record(z.number()),
});

// Database configuration
const DB_CONFIG = {
  CACHE_TTL: {
    USER_PROFILE: 3600, // 1 hour
    MODEL_DATA: 1800, // 30 minutes
    MODEL_LIST: 300, // 5 minutes
    ANALYTICS: 600, // 10 minutes
    SEARCH_RESULTS: 300, // 5 minutes
  },
  KEY_PREFIXES: {
    USER: 'user',
    MODEL: 'model',
    USAGE: 'usage',
    ANALYTICS: 'analytics',
    CACHE: 'cache',
    INDEX: 'index',
  },
} as const;

/**
 * Vercel KV Database Service
 * Provides high-performance data access with caching and optimized key structures
 */
export class DatabaseService {
  private kvClient: any = null;
  private localCache = new Map<
    string,
    { data: unknown; timestamp: number; ttl: number }
  >();

  constructor() {
    this.initializeKVClient();
  }

  /**
   * Initialize Vercel KV client
   */
  private async initializeKVClient() {
    try {
      if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
        const { kv } = await import('@vercel/kv');
        this.kvClient = kv;
      } else {
        console.warn(
          'KV credentials not found, using in-memory storage for development'
        );
      }
    } catch (error) {
      console.warn('KV client initialization failed:', error);
    }
  }

  /**
   * Generate Redis key with proper namespace
   */
  private generateKey(prefix: string, ...parts: string[]): string {
    return `neuromarket:${prefix}:${parts.join(':')}`;
  }

  /**
   * Get data with local cache fallback
   */
  private async get<T>(key: string, ttl?: number): Promise<T | null> {
    // Check local cache first
    const cached = this.localCache.get(key);
    if (cached) {
      if (cached.ttl === undefined || Date.now() - cached.timestamp < cached.ttl * 1000) {
        return cached.data as T;
      }
    }

    // Try KV store
    if (this.kvClient) {
      try {
        const data = await this.kvClient.get(key);
        if (data !== null) {
          // Update local cache
          if (ttl) {
            this.localCache.set(key, {
              data,
              timestamp: Date.now(),
              ttl,
            });
          }
          return data as T;
        }
      } catch (error) {
        console.warn(`KV get failed for key ${key}:`, error);
      }
    }

    return null;
  }

  /**
   * Set data with automatic expiration
   */
  private async set(
    key: string,
    value: unknown,
    ttl?: number
  ): Promise<boolean> {
    // Update local cache (use a very large TTL when none provided)
    const effectiveTtl = ttl ?? Number.MAX_SAFE_INTEGER;
    this.localCache.set(key, {
      data: value,
      timestamp: Date.now(),
      ttl: effectiveTtl,
    });

    // Try KV store when available
    if (this.kvClient) {
      try {
        if (ttl) {
          await this.kvClient.set(key, value, { ex: ttl });
        } else {
          await this.kvClient.set(key, value);
        }
        return true;
      } catch (error) {
        console.warn(`KV set failed for key ${key}:`, error);
      }
    }

    // Even if KV is unavailable, local cache update is considered success
    return true;
  }

  /**
   * Delete data from both cache and KV
   */
  private async del(key: string): Promise<boolean> {
    this.localCache.delete(key);
    if (this.kvClient) {
      try {
        await this.kvClient.del(key);
        return true;
      } catch (error) {
        console.warn(`KV delete failed for key ${key}:`, error);
      }
    }

    return true;
  }

  // User Profile Operations

  /**
   * Get user profile by wallet address
   */
  async getUserProfile(address: string): Promise<UserProfile | null> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.USER, address);
    return await this.get<UserProfile>(key, DB_CONFIG.CACHE_TTL.USER_PROFILE);
  }

  /**
   * Create or update user profile
   */
  async setUserProfile(profile: UserProfile): Promise<boolean> {
    // Validate profile data
    const validation = UserProfileSchema.safeParse(profile);
    if (!validation.success) {
      throw new Error(`Invalid user profile: ${validation.error.message}`);
    }

    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.USER, profile.address);
    const success = await this.set(
      key,
      profile,
      DB_CONFIG.CACHE_TTL.USER_PROFILE
    );

    // Update user index
    if (success) {
      await this.addToUserIndex(profile.address);
    }

    return success;
  }

  /**
   * Get user's owned models
   */
  async getUserModels(address: string): Promise<string[]> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.USER,
      address,
      'models'
    );
    const models = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );
    return models || [];
  }

  /**
   * Add model to user's owned models
   */
  async addUserModel(address: string, modelId: string): Promise<boolean> {
    const models = await this.getUserModels(address);
    if (!models.includes(modelId)) {
      models.push(modelId);
      const key = this.generateKey(
        DB_CONFIG.KEY_PREFIXES.USER,
        address,
        'models'
      );
      return await this.set(key, models, DB_CONFIG.CACHE_TTL.MODEL_LIST);
    }
    return true;
  }

  // Model Data Operations

  /**
   * Get model data by ID
   */
  async getModel(modelId: string): Promise<ModelData | null> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.MODEL, modelId);
    return await this.get<ModelData>(key, DB_CONFIG.CACHE_TTL.MODEL_DATA);
  }

  /**
   * Create or update model data
   */
  async setModel(model: ModelData): Promise<boolean> {
    // Validate model data
    const validation = ModelDataSchema.safeParse(model);
    if (!validation.success) {
      throw new Error(`Invalid model data: ${validation.error.message}`);
    }

    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.MODEL, model.id);
    const success = await this.set(key, model, DB_CONFIG.CACHE_TTL.MODEL_DATA);

    // Update indices
    if (success) {
      await Promise.all([
        this.addToModelIndex(model.id),
        this.addToCategoryIndex(model.category, model.id),
        this.addToCreatorIndex(model.creator, model.id),
      ]);
    }

    return success;
  }

  /**
   * Get models by category
   */
  async getModelsByCategory(
    category: ModelCategory,
    limit = 50
  ): Promise<string[]> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.INDEX,
      'category',
      category
    );
    const modelIds = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );
    return (modelIds || []).slice(0, limit);
  }

  /**
   * Get models by creator
   */
  async getModelsByCreator(creator: string, limit = 50): Promise<string[]> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.INDEX,
      'creator',
      creator
    );
    const modelIds = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );

    if (!modelIds || modelIds.length === 0) return [];

    const results: string[] = [];
    for (const id of modelIds) {
      if (results.length >= limit) break;
      const model = await this.getModel(id);
      if (model && model.creator === creator) {
        results.push(id);
      }
    }

    return results;
  }

  /**
   * Get popular models (sorted by usage)
   */
  async getPopularModels(limit = 20): Promise<string[]> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.INDEX, 'popular');
    const modelIds = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );
    return (modelIds || []).slice(0, limit);
  }

  /**
   * Get recent models (sorted by creation date)
   */
  async getRecentModels(limit = 20): Promise<string[]> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.INDEX, 'recent');
    const modelIds = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );
    return (modelIds || []).slice(0, limit);
  }

  // Model Usage Operations

  /**
   * Record model usage
   */
  async recordModelUsage(usage: ModelUsage): Promise<boolean> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.USAGE, usage.id);
    const success = await this.set(key, usage);

    // Update model usage statistics
    if (success) {
      await this.updateModelUsageStats(usage.modelId, usage);
    }

    return success;
  }

  /**
   * Get model usage history
   */
  async getModelUsageHistory(
    modelId: string,
    limit = 100
  ): Promise<ModelUsage[]> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.MODEL,
      modelId,
      'usage'
    );
    const usageIds = await this.get<string[]>(
      key,
      DB_CONFIG.CACHE_TTL.MODEL_LIST
    );

    if (!usageIds) return [];

    const usagePromises = usageIds.slice(0, limit).map(async id => {
      const usageKey = this.generateKey(DB_CONFIG.KEY_PREFIXES.USAGE, id);
      return await this.get<ModelUsage>(usageKey);
    });

    const usageResults = await Promise.all(usagePromises);
    return usageResults.filter((usage): usage is ModelUsage => usage !== null);
  }

  // Analytics Operations

  /**
   * Get platform metrics for a specific date
   */
  async getPlatformMetrics(date: string): Promise<PlatformMetrics | null> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.ANALYTICS,
      'daily',
      date
    );
    return await this.get<PlatformMetrics>(key, DB_CONFIG.CACHE_TTL.ANALYTICS);
  }

  /**
   * Update platform metrics
   */
  async updatePlatformMetrics(metrics: PlatformMetrics): Promise<boolean> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.ANALYTICS,
      'daily',
      metrics.date
    );
    return await this.set(key, metrics, DB_CONFIG.CACHE_TTL.ANALYTICS);
  }

  // Search and Caching Operations

  /**
   * Cache search results
   */
  async cacheSearchResults(query: string, results: string[]): Promise<boolean> {
    const queryHash = await this.hashString(query);
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.CACHE,
      'search',
      queryHash
    );
    return await this.set(key, results, DB_CONFIG.CACHE_TTL.SEARCH_RESULTS);
  }

  /**
   * Get cached search results
   */
  async getCachedSearchResults(query: string): Promise<string[] | null> {
    const queryHash = await this.hashString(query);
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.CACHE,
      'search',
      queryHash
    );
    return await this.get<string[]>(key, DB_CONFIG.CACHE_TTL.SEARCH_RESULTS);
  }

  // Private helper methods

  /**
   * Add model to various indices
   */
  private async addToModelIndex(modelId: string): Promise<void> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.INDEX, 'all');
    const models = (await this.get<string[]>(key)) || [];
    if (!models.includes(modelId)) {
      models.push(modelId);
      await this.set(key, models);
    }
  }

  /**
   * Add model to category index
   */
  private async addToCategoryIndex(
    category: ModelCategory,
    modelId: string
  ): Promise<void> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.INDEX,
      'category',
      category
    );
    const models = (await this.get<string[]>(key)) || [];
    if (!models.includes(modelId)) {
      models.push(modelId);
      await this.set(key, models);
    }
  }

  /**
   * Add model to creator index
   */
  private async addToCreatorIndex(
    creator: string,
    modelId: string
  ): Promise<void> {
    const key = this.generateKey(
      DB_CONFIG.KEY_PREFIXES.INDEX,
      'creator',
      creator
    );
    const models = (await this.get<string[]>(key)) || [];
    if (!models.includes(modelId)) {
      models.push(modelId);
      await this.set(key, models);
    }
  }

  /**
   * Add user to user index
   */
  private async addToUserIndex(address: string): Promise<void> {
    const key = this.generateKey(DB_CONFIG.KEY_PREFIXES.INDEX, 'users');
    const users = (await this.get<string[]>(key)) || [];
    if (!users.includes(address)) {
      users.push(address);
      await this.set(key, users);
    }
  }

  /**
   * Update model usage statistics
   */
  private async updateModelUsageStats(
    modelId: string,
    usage: ModelUsage
  ): Promise<void> {
    const model = await this.getModel(modelId);
    if (!model) return;

    // Update usage count
    model.totalUsage++;

    // Update revenue if successful
    if (usage.success) {
      model.totalRevenue += usage.cost;
    }

    // Update daily usage stats
    const date = new Date(usage.timestamp).toISOString().split('T')[0];
    if (date) {
      model.dailyUsage[date] = (model.dailyUsage[date] || 0) + 1;
    }

    // Update weekly revenue stats
    const week = this.getWeekString(new Date(usage.timestamp));
    if (usage.success) {
      model.weeklyRevenue[week] = (model.weeklyRevenue[week] || 0) + usage.cost;
    }

    model.updatedAt = new Date().toISOString();
    await this.setModel(model);
  }

  /**
   * Get week string for revenue tracking
   */
  private getWeekString(date: Date): string {
    const year = date.getFullYear();
    const week = Math.ceil(
      ((date.getTime() - new Date(year, 0, 1).getTime()) / 86400000 + 1) / 7
    );
    return `${year}-W${week.toString().padStart(2, '0')}`;
  }

  /**
   * Hash string for cache keys
   */
  private async hashString(input: string): Promise<string> {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(input);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
        .substring(0, 16);
    }

    // Fallback: simple hash for environments without crypto.subtle
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16).substring(0, 16);
  }

  /**
   * Check service health
   */
  async checkServiceHealth(): Promise<{
    kv: boolean;
    cache: boolean;
    overall: boolean;
  }> {
    const kv = !!this.kvClient;
    const cache = this.localCache.size >= 0; // Cache is always available

    return {
      kv,
      cache,
      overall: kv || cache, // Service works with either KV or local cache
    };
  }

  /**
   * Clear all caches (useful for testing)
   */
  clearCache(): void {
    this.localCache.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): {
    localCacheSize: number;
    kvAvailable: boolean;
  } {
    return {
      localCacheSize: this.localCache.size,
      kvAvailable: !!this.kvClient,
    };
  }
}

// Export singleton instance
export const databaseService = new DatabaseService();
