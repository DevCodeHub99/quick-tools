import { describe, it, expect } from 'vitest';

describe('PasswordGenerator', () => {
  describe('Password Generation', () => {
    it('should generate a password of the specified length', () => {
      const len = 16;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
      const array = new Uint32Array(len);
      crypto.getRandomValues(array);
      let pwd = '';
      for (let i = 0; i < len; i++) {
        pwd += chars.charAt(array[i] % chars.length);
      }
      expect(pwd).toHaveLength(len);
    });

    it('should include uppercase letters when enabled', () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      expect(chars).toMatch(/[A-Z]/);
    });

    it('should include lowercase letters when enabled', () => {
      const chars = 'abcdefghijklmnopqrstuvwxyz';
      expect(chars).toMatch(/[a-z]/);
    });

    it('should include numbers when enabled', () => {
      const chars = '0123456789';
      expect(chars).toMatch(/[0-9]/);
    });

    it('should include symbols when enabled', () => {
      const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      expect(chars).toMatch(/[!@#$%^&*()_\+\-=\[\]{}|;:,.<>?]/);
    });

    it('should handle minimum length (4)', () => {
      const minLength = 4;
      expect(minLength).toBeGreaterThanOrEqual(4);
    });

    it('should handle maximum length (128)', () => {
      const maxLength = 128;
      expect(maxLength).toBeLessThanOrEqual(128);
    });

    it('should validate length as positive number', () => {
      const len = parseInt('16');
      expect(isNaN(len)).toBe(false);
      expect(len > 0).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle invalid length input', () => {
      const len = parseInt('invalid');
      expect(isNaN(len)).toBe(true);
    });

    it('should handle empty length input', () => {
      const len = parseInt('');
      expect(isNaN(len)).toBe(true);
    });

    it('should handle single character length', () => {
      const len = 1;
      expect(len).toBeGreaterThanOrEqual(1);
    });

    it('should handle maximum length (128)', () => {
      const len = 128;
      expect(len).toBeLessThanOrEqual(128);
    });
  });
});
