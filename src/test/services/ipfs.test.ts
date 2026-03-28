/**
 * IPFS Service Unit Tests
 *
 * Tests for IPFS integration service including model upload/download,
 * validation, error handling, and fallback mechanisms.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  IPFSStorageService,
  type IPFSModelPackage,
} from '../../lib/services/ipfs';

describe('IPFSStorageService', () => {
  let ipfsService: IPFSStorageService;

  beforeEach(() => {
    ipfsService = new IPFSStorageService();
    ipfsService.clearCache();
  });

  describe('Model Package Validation', () => {
    it('should validate correct model package', async () => {
      const validPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(1024), // 1KB
          format: 'ONNX',
          checksum: 'a'.repeat(64), // Valid SHA-256 length
        },
        metadata: {
          name: 'Test Model',
          description: 'A test model for validation',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test', 'validation'],
        },
        schemas: {
          input: { type: 'object', properties: { data: { type: 'array' } } },
          output: {
            type: 'object',
            properties: { result: { type: 'number' } },
          },
        },
        examples: {
          input: { data: [1, 2, 3] },
          output: { result: 0.95 },
        },
      };

      // Mock the checksum calculation to match our test data
      const originalCalculateSHA256 = (ipfsService as any).calculateSHA256;
      (ipfsService as any).calculateSHA256 = vi
        .fn()
        .mockResolvedValue('a'.repeat(64));

      const result = await ipfsService.uploadModel(validPackage);

      expect(result.success).toBe(true);
      expect(result.ipfsHash).toBeDefined();
      expect(result.size).toBe(1024);

      // Restore original method
      (ipfsService as any).calculateSHA256 = originalCalculateSHA256;
    });

    it('should reject model package with invalid format', async () => {
      const invalidPackage = {
        model: {
          file: new Uint8Array(1024),
          format: 'InvalidFormat', // Invalid format
          checksum: 'a'.repeat(64),
        },
        metadata: {
          name: 'Test Model',
          description: 'A test model',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test'],
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      } as any;

      const result = await ipfsService.uploadModel(invalidPackage);

      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid model package');
    });

    it('should reject oversized model', async () => {
      const oversizedPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(60 * 1024 * 1024), // 60MB - exceeds 50MB limit
          format: 'ONNX',
          checksum: 'a'.repeat(64),
        },
        metadata: {
          name: 'Large Model',
          description: 'A model that exceeds size limits',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test', 'large'],
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      };

      const result = await ipfsService.uploadModel(oversizedPackage);

      expect(result.success).toBe(false);
      expect(result.error).toContain('exceeds 50MB limit');
      expect(result.error).toContain('compression');
    });

    it('should reject model with invalid checksum', async () => {
      const invalidChecksumPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(1024),
          format: 'ONNX',
          checksum: 'invalid_checksum', // Wrong checksum
        },
        metadata: {
          name: 'Test Model',
          description: 'A test model',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test'],
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      };

      const result = await ipfsService.uploadModel(invalidChecksumPackage);

      expect(result.success).toBe(false);
      expect(result.error).toContain('checksum verification failed');
    });
  });

  describe('Model Upload and Download', () => {
    it('should upload and download model successfully', async () => {
      const testPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(1024),
          format: 'ONNX',
          checksum: 'a'.repeat(64),
        },
        metadata: {
          name: 'Test Model',
          description: 'A test model',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test'],
        },
        schemas: {
          input: { type: 'object' },
          output: { type: 'object' },
        },
        examples: {
          input: { data: [1, 2, 3] },
          output: { result: 0.95 },
        },
      };

      // Mock checksum calculation
      (ipfsService as any).calculateSHA256 = vi
        .fn()
        .mockResolvedValue('a'.repeat(64));

      // Upload model
      const uploadResult = await ipfsService.uploadModel(testPackage);
      expect(uploadResult.success).toBe(true);
      expect(uploadResult.ipfsHash).toBeDefined();

      // Download model
      const downloadResult = await ipfsService.downloadModel(
        uploadResult.ipfsHash!
      );
      expect(downloadResult.success).toBe(true);
      expect(downloadResult.data).toBeDefined();
      expect(downloadResult.data!.metadata.name).toBe('Test Model');
      expect(downloadResult.cached).toBe(true); // Should be cached after upload
    });

    it('should handle download of non-existent model', async () => {
      const result = await ipfsService.downloadModel(
        'QmNonExistentHash123456789'
      );

      expect(result.success).toBe(false);
      expect(result.error).toContain('not found');
    });

    it('should use cache for repeated downloads', async () => {
      const testPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(512),
          format: 'PyTorch',
          checksum: 'b'.repeat(64),
        },
        metadata: {
          name: 'Cached Model',
          description: 'A model for cache testing',
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: ['test', 'cache'],
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      };

      // Mock checksum calculation
      (ipfsService as any).calculateSHA256 = vi
        .fn()
        .mockResolvedValue('b'.repeat(64));

      // Upload model
      const uploadResult = await ipfsService.uploadModel(testPackage);
      expect(uploadResult.success).toBe(true);

      // First download
      const firstDownload = await ipfsService.downloadModel(
        uploadResult.ipfsHash!
      );
      expect(firstDownload.success).toBe(true);
      expect(firstDownload.cached).toBe(true);

      // Second download should also be cached
      const secondDownload = await ipfsService.downloadModel(
        uploadResult.ipfsHash!
      );
      expect(secondDownload.success).toBe(true);
      expect(secondDownload.cached).toBe(true);
    });
  });

  describe('Service Health and Optimization', () => {
    it('should check service health', async () => {
      const health = await ipfsService.checkServiceHealth();

      expect(health).toHaveProperty('web3Storage');
      expect(health).toHaveProperty('pinata');
      expect(health).toHaveProperty('overall');
      expect(typeof health.web3Storage).toBe('boolean');
      expect(typeof health.pinata).toBe('boolean');
      expect(typeof health.overall).toBe('boolean');
    });

    it('should provide optimization recommendations for large models', () => {
      const size60MB = 60 * 1024 * 1024;
      const size120MB = 120 * 1024 * 1024;

      const recommendations60 =
        ipfsService.getOptimizationRecommendations(size60MB);
      expect(recommendations60.length).toBeGreaterThan(0);
      expect(
        recommendations60.some(r => r.includes('60.0MB exceeds 50MB limit'))
      ).toBe(true);
      expect(recommendations60.some(r => r.includes('quantization'))).toBe(
        true
      );

      const recommendations120 =
        ipfsService.getOptimizationRecommendations(size120MB);
      expect(recommendations120.length).toBeGreaterThan(
        recommendations60.length
      );
      expect(recommendations120.some(r => r.includes('splitting'))).toBe(true);
    });

    it('should not provide recommendations for acceptable sizes', () => {
      const size30MB = 30 * 1024 * 1024;
      const recommendations =
        ipfsService.getOptimizationRecommendations(size30MB);
      expect(recommendations.length).toBe(0);
    });
  });

  describe('Mock Implementation', () => {
    it('should handle mock IPFS hash downloads', async () => {
      const mockHash = 'QmMock123456789';
      const result = await ipfsService.downloadModel(mockHash);

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data!.metadata.name).toBe('Demo Model');
      expect(result.data!.model.format).toBe('ONNX');
    });

    it('should generate unique mock hashes for uploads', async () => {
      const testPackage: IPFSModelPackage = {
        model: {
          file: new Uint8Array(100),
          format: 'TensorFlow',
          checksum: 'c'.repeat(64),
        },
        metadata: {
          name: 'Mock Test Model',
          description: 'Testing mock functionality',
          version: '1.0.0',
          author: 'Mock Author',
          license: 'MIT',
          tags: ['mock', 'test'],
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      };

      // Mock checksum calculation
      (ipfsService as any).calculateSHA256 = vi
        .fn()
        .mockResolvedValue('c'.repeat(64));

      const result1 = await ipfsService.uploadModel(testPackage);
      const result2 = await ipfsService.uploadModel(testPackage);

      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
      expect(result1.ipfsHash).not.toBe(result2.ipfsHash); // Should generate unique hashes
    });
  });

  describe('Error Handling', () => {
    it('should handle missing required fields', async () => {
      const incompletePackage = {
        model: {
          file: new Uint8Array(1024),
          format: 'ONNX',
          // Missing checksum
        },
        metadata: {
          name: 'Incomplete Model',
          // Missing required fields
        },
      } as any;

      const result = await ipfsService.uploadModel(incompletePackage);
      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid model package');
    });

    it('should handle invalid metadata', async () => {
      const invalidMetadataPackage = {
        model: {
          file: new Uint8Array(1024),
          format: 'ONNX',
          checksum: 'a'.repeat(64),
        },
        metadata: {
          name: '', // Empty name should be invalid
          description: 'A'.repeat(2000), // Too long description
          version: '1.0.0',
          author: 'Test Author',
          license: 'MIT',
          tags: new Array(15).fill('tag'), // Too many tags
        },
        schemas: {
          input: {},
          output: {},
        },
        examples: {
          input: {},
          output: {},
        },
      } as any;

      const result = await ipfsService.uploadModel(invalidMetadataPackage);
      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid model package');
    });
  });
});
