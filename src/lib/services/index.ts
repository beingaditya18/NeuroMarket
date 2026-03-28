/**
 * Core Services Index
 *
 * Exports all core services and provides service health monitoring
 * and initialization utilities for the NeuroMarket deployment system.
 */

export { IPFSStorageService, ipfsService } from './ipfs';
export { MockBlockchainService, blockchainService } from './blockchain';
export { DatabaseService, databaseService } from './database';

export type {
  IPFSModelPackage,
  ModelFormat,
  IPFSUploadResult,
  IPFSDownloadResult,
} from './ipfs';

export type {
  WalletInfo,
  Transaction,
  BlockchainState,
  ModelContract,
  TransactionRequest,
  TransactionResult,
} from './blockchain';

export type {
  UserProfile,
  ModelData,
  ModelUsage,
  PlatformMetrics,
  ModelCategory,
} from './database';

/**
 * Service Health Monitor
 * Provides centralized health checking for all core services
 */
export class ServiceHealthMonitor {
  /**
   * Check health of all core services
   */
  static async checkAllServices(): Promise<{
    ipfs: {
      web3Storage: boolean;
      pinata: boolean;
      overall: boolean;
    };
    blockchain: {
      mock: boolean;
      kv: boolean;
      overall: boolean;
    };
    database: {
      kv: boolean;
      cache: boolean;
      overall: boolean;
    };
    overall: boolean;
  }> {
    const [ipfsHealth, blockchainHealth, databaseHealth] = await Promise.all([
      import('./ipfs').then(({ ipfsService }) =>
        ipfsService.checkServiceHealth()
      ),
      import('./blockchain').then(({ blockchainService }) =>
        blockchainService.checkServiceHealth()
      ),
      import('./database').then(({ databaseService }) =>
        databaseService.checkServiceHealth()
      ),
    ]);

    const overall =
      ipfsHealth.overall && blockchainHealth.overall && databaseHealth.overall;

    return {
      ipfs: ipfsHealth,
      blockchain: blockchainHealth,
      database: databaseHealth,
      overall,
    };
  }

  /**
   * Get service status summary
   */
  static async getServiceStatus(): Promise<{
    status: 'healthy' | 'degraded' | 'unhealthy';
    services: {
      ipfs: 'up' | 'degraded' | 'down';
      blockchain: 'up' | 'degraded' | 'down';
      database: 'up' | 'degraded' | 'down';
    };
    message: string;
  }> {
    const health = await this.checkAllServices();

    const services = {
      ipfs: health.ipfs.overall
        ? 'up'
        : health.ipfs.web3Storage || health.ipfs.pinata
          ? 'degraded'
          : 'down',
      blockchain: health.blockchain.overall
        ? 'up'
        : health.blockchain.mock
          ? 'degraded'
          : 'down',
      database: health.database.overall
        ? 'up'
        : health.database.cache
          ? 'degraded'
          : 'down',
    } as const;

    const upCount = Object.values(services).filter(s => s === 'up').length;
    const degradedCount = Object.values(services).filter(
      s => s === 'degraded'
    ).length;

    let status: 'healthy' | 'degraded' | 'unhealthy';
    let message: string;

    if (upCount === 3) {
      status = 'healthy';
      message = 'All services are operational';
    } else if (upCount + degradedCount === 3) {
      status = 'degraded';
      message = 'Some services are running with limited functionality';
    } else {
      status = 'unhealthy';
      message = 'Critical services are unavailable';
    }

    return {
      status,
      services,
      message,
    };
  }
}

/**
 * Service Initialization Utility
 * Handles initialization and demo data setup for all services
 */
export class ServiceInitializer {
  /**
   * Initialize all services with demo data
   */
  static async initializeWithDemoData(): Promise<{
    success: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];

    try {
      // Initialize blockchain service with demo data
      const { blockchainService } = await import('./blockchain');
      await blockchainService.addDemoData();
    } catch (error) {
      errors.push(`Blockchain demo data initialization failed: ${error}`);
    }

    try {
      // Initialize database with demo models and users
      await this.initializeDemoModels();
    } catch (error) {
      errors.push(`Database demo data initialization failed: ${error}`);
    }

    try {
      // Initialize IPFS with demo models
      await this.initializeDemoIPFSData();
    } catch (error) {
      errors.push(`IPFS demo data initialization failed: ${error}`);
    }

    return {
      success: errors.length === 0,
      errors,
    };
  }

  /**
   * Initialize demo models in database
   */
  private static async initializeDemoModels(): Promise<void> {
    const { databaseService } = await import('./database');

    // Demo user profiles
    const demoUsers = [
      {
        address: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        username: 'ai_researcher',
        bio: 'AI researcher specializing in computer vision',
        reputation: 85,
        totalEarnings: 2.5,
        totalSpent: 0.8,
        modelsOwned: ['demo-model-1'],
        favoriteModels: ['demo-model-2'],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          notifications: true,
          publicProfile: true,
          defaultCurrency: 'ETH' as const,
        },
      },
      {
        address: '0x8ba1f109551bD432803012645Hac136c0532925a',
        username: 'ml_developer',
        bio: 'Machine learning developer and model creator',
        reputation: 92,
        totalEarnings: 4.2,
        totalSpent: 1.5,
        modelsOwned: ['demo-model-2'],
        favoriteModels: ['demo-model-1'],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          notifications: true,
          publicProfile: true,
          defaultCurrency: 'MATIC' as const,
        },
      },
    ];

    // Demo models
    const demoModels = [
      {
        id: 'demo-model-1',
        name: 'Image Classification Model',
        description:
          'High-accuracy image classification model trained on ImageNet',
        longDescription:
          'This model provides state-of-the-art image classification capabilities with 95% accuracy on common objects. Perfect for e-commerce, content moderation, and automated tagging applications.',
        category: 'computer-vision' as const,
        subcategory: 'classification',
        creator: '0x742d35Cc6634C0532925a3b8D0C9e3e4c413c123',
        ipfsHash: 'QmDemoModel1Hash123456789',
        price: 0.01,
        currency: 'ETH' as const,
        totalUsage: 156,
        totalRevenue: 1.56,
        averageRating: 4.7,
        ratingCount: 23,
        performanceScore: 94,
        modelSize: 25 * 1024 * 1024, // 25MB
        format: 'ONNX' as const,
        inputSchema: {
          type: 'object',
          properties: {
            image: { type: 'string', format: 'base64' },
          },
          required: ['image'],
        },
        outputSchema: {
          type: 'object',
          properties: {
            predictions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  class: { type: 'string' },
                  confidence: { type: 'number' },
                },
              },
            },
          },
        },
        requirements: {
          memory: 512,
          computeTime: 2,
          gpuRequired: false,
        },
        tags: [
          'computer-vision',
          'classification',
          'imagenet',
          'production-ready',
        ],
        version: '1.2.0',
        license: 'MIT',
        isActive: true,
        isPublic: true,
        createdAt: new Date(
          Date.now() - 30 * 24 * 60 * 60 * 1000
        ).toISOString(), // 30 days ago
        updatedAt: new Date().toISOString(),
        dailyUsage: {
          [new Date().toISOString().split('T')[0] as string]: 12,
          [new Date(Date.now() - 24 * 60 * 60 * 1000)
            .toISOString()
            .split('T')[0] as string]: 8,
        },
        weeklyRevenue: {
          '2024-W01': 0.45,
          '2024-W02': 0.62,
        },
      },
      {
        id: 'demo-model-2',
        name: 'Text Generation Model',
        description:
          'Advanced text generation model for creative writing and content creation',
        longDescription:
          'A powerful language model fine-tuned for creative writing, marketing copy, and content generation. Supports multiple styles and tones with excellent coherence and creativity.',
        category: 'natural-language' as const,
        subcategory: 'generation',
        creator: '0x8ba1f109551bD432803012645Hac136c0532925a',
        ipfsHash: 'QmDemoModel2Hash987654321',
        price: 0.005,
        currency: 'MATIC' as const,
        totalUsage: 89,
        totalRevenue: 0.445,
        averageRating: 4.5,
        ratingCount: 18,
        performanceScore: 88,
        modelSize: 42 * 1024 * 1024, // 42MB
        format: 'PyTorch' as const,
        inputSchema: {
          type: 'object',
          properties: {
            prompt: { type: 'string', maxLength: 500 },
            max_length: { type: 'number', minimum: 10, maximum: 1000 },
            temperature: { type: 'number', minimum: 0.1, maximum: 2.0 },
          },
          required: ['prompt'],
        },
        outputSchema: {
          type: 'object',
          properties: {
            generated_text: { type: 'string' },
            confidence: { type: 'number' },
          },
        },
        requirements: {
          memory: 1024,
          computeTime: 5,
          gpuRequired: true,
        },
        tags: ['nlp', 'text-generation', 'creative-writing', 'gpt'],
        version: '2.1.0',
        license: 'Apache-2.0',
        isActive: true,
        isPublic: true,
        createdAt: new Date(
          Date.now() - 15 * 24 * 60 * 60 * 1000
        ).toISOString(), // 15 days ago
        updatedAt: new Date().toISOString(),
        dailyUsage: {
          [new Date().toISOString().split('T')[0] as string]: 7,
          [new Date(Date.now() - 24 * 60 * 60 * 1000)
            .toISOString()
            .split('T')[0] as string]: 5,
        },
        weeklyRevenue: {
          '2024-W01': 0.125,
          '2024-W02': 0.18,
        },
      },
    ];

    // Save demo data
    for (const user of demoUsers) {
      await databaseService.setUserProfile(user);
    }

    for (const model of demoModels) {
      await databaseService.setModel(model);
    }
  }

  /**
   * Initialize demo IPFS data
   */
  private static async initializeDemoIPFSData(): Promise<void> {
    // IPFS demo data is created on-demand when models are accessed
    // This is handled by the mock implementation in the IPFS service
    console.log('IPFS demo data will be created on-demand');
  }

  /**
   * Reset all services to clean state
   */
  static async resetAllServices(): Promise<void> {
    const [ipfsService, blockchainService, databaseService] = await Promise.all(
      [
        import('./ipfs').then(({ ipfsService }) => ipfsService),
        import('./blockchain').then(
          ({ blockchainService }) => blockchainService
        ),
        import('./database').then(({ databaseService }) => databaseService),
      ]
    );

    await Promise.all([
      ipfsService.clearCache(),
      blockchainService.resetState(),
      databaseService.clearCache(),
    ]);
  }
}
