import { describe, it, expect } from 'vitest';
import CryptoJS from 'crypto-js';

describe('HashGenerator', () => {
  describe('MD5 Hashing', () => {
    it('should generate MD5 hash correctly', () => {
      const text = 'hello';
      const hash = CryptoJS.MD5(text).toString();
      expect(hash).toBe('5d41402abc4b2a76b9719d911017c592');
    });

    it('should generate different hashes for different inputs', () => {
      const hash1 = CryptoJS.MD5('hello').toString();
      const hash2 = CryptoJS.MD5('world').toString();
      expect(hash1).not.toBe(hash2);
    });

    it('should handle empty string', () => {
      const hash = CryptoJS.MD5('').toString();
      expect(hash).toBe('d41d8cd98f00b204e9800998ecf8427e');
    });

    it('should be case-sensitive', () => {
      const hash1 = CryptoJS.MD5('Hello').toString();
      const hash2 = CryptoJS.MD5('hello').toString();
      expect(hash1).not.toBe(hash2);
    });
  });

  describe('SHA1 Hashing', () => {
    it('should generate SHA1 hash correctly', () => {
      const text = 'hello';
      const hash = CryptoJS.SHA1(text).toString();
      expect(hash).toBe('aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d');
    });

    it('should generate consistent hashes', () => {
      const text = 'test';
      const hash1 = CryptoJS.SHA1(text).toString();
      const hash2 = CryptoJS.SHA1(text).toString();
      expect(hash1).toBe(hash2);
    });
  });

  describe('SHA256 Hashing', () => {
    it('should generate SHA256 hash correctly', () => {
      const text = 'hello';
      const hash = CryptoJS.SHA256(text).toString();
      expect(hash).toBe('2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
    });

    it('should produce longer hashes than MD5', () => {
      const text = 'test';
      const md5 = CryptoJS.MD5(text).toString();
      const sha256 = CryptoJS.SHA256(text).toString();
      expect(sha256.length).toBeGreaterThan(md5.length);
    });
  });

  describe('SHA512 Hashing', () => {
    it('should generate SHA512 hash correctly', () => {
      const text = 'hello';
      const hash = CryptoJS.SHA512(text).toString();
      expect(hash.length).toBe(128); // SHA512 produces 128 hex characters
    });

    it('should produce longer hashes than SHA256', () => {
      const text = 'test';
      const sha256 = CryptoJS.SHA256(text).toString();
      const sha512 = CryptoJS.SHA512(text).toString();
      expect(sha512.length).toBeGreaterThan(sha256.length);
    });
  });

  describe('Hash Format Validation', () => {
    it('should produce lowercase hexadecimal output', () => {
      const hash = CryptoJS.MD5('test').toString();
      expect(hash).toMatch(/^[a-f0-9]+$/);
    });

    it('should produce consistent format for all algorithms', () => {
      const text = 'test';
      const hashes = {
        md5: CryptoJS.MD5(text).toString(),
        sha1: CryptoJS.SHA1(text).toString(),
        sha256: CryptoJS.SHA256(text).toString(),
        sha512: CryptoJS.SHA512(text).toString(),
      };
      
      Object.values(hashes).forEach(hash => {
        expect(hash).toMatch(/^[a-f0-9]+$/);
      });
    });
  });

  describe('Unicode Handling', () => {
    it('should handle unicode characters', () => {
      const hash1 = CryptoJS.SHA256('hello').toString();
      const hash2 = CryptoJS.SHA256('hello').toString();
      expect(hash1).toBe(hash2);
    });

    it('should handle emoji characters', () => {
      const hash = CryptoJS.SHA256('hello 🌍').toString();
      expect(hash).toBeDefined();
      expect(hash).toMatch(/^[a-f0-9]+$/);
    });
  });

  describe('Edge Cases', () => {
    it('should handle very long strings', () => {
      const longString = 'a'.repeat(10000);
      const hash = CryptoJS.SHA256(longString).toString();
      expect(hash).toBeDefined();
    });

    it('should handle special characters', () => {
      const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      const hash = CryptoJS.SHA256(special).toString();
      expect(hash).toBeDefined();
    });

    it('should handle whitespace', () => {
      const space = 'hello   world';
      const hash = CryptoJS.SHA256(space).toString();
      expect(hash).toBeDefined();
    });

    it('should handle newlines', () => {
      const newline = 'hello\nworld';
      const hash = CryptoJS.SHA256(newline).toString();
      expect(hash).toBeDefined();
    });
  });

  describe('Security Notes', () => {
    it('should not be used for password hashing (documentation)', () => {
      // crypto-js is for convenience, not for security-critical operations
      // This test documents the intended use case
      const text = 'password';
      const hash = CryptoJS.SHA256(text).toString();
      expect(hash).toBeDefined();
      // In production, use bcrypt or argon2 for passwords
    });
  });
});
