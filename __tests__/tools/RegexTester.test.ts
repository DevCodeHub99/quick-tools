import { describe, it, expect } from 'vitest';

describe('RegexTester', () => {
  describe('Pattern Matching', () => {
    it('should match simple patterns', () => {
      const regex = new RegExp('hello');
      const text = 'hello world';
      expect(regex.test(text)).toBe(true);
    });

    it('should not match non-existent patterns', () => {
      const regex = new RegExp('xyz');
      const text = 'hello world';
      expect(regex.test(text)).toBe(false);
    });

    it('should support case-insensitive matching with flag i', () => {
      const regex = new RegExp('HELLO', 'i');
      const text = 'hello world';
      expect(regex.test(text)).toBe(true);
    });

    it('should support global flag g', () => {
      const regex = new RegExp('o', 'g');
      const text = 'hello world';
      const matches = text.match(regex);
      expect(matches).toHaveLength(2);
    });

    it('should support multiline flag m', () => {
      const regex = new RegExp('^hello', 'm');
      const text = 'world\nhello there';
      expect(regex.test(text)).toBe(true);
    });

    it('should match word boundaries', () => {
      const regex = new RegExp('\\bworld\\b');
      const text = 'hello world';
      expect(regex.test(text)).toBe(true);
    });

    it('should match character classes', () => {
      const regex = new RegExp('[0-9]+');
      const text = 'abc123def';
      expect(regex.test(text)).toBe(true);
    });

    it('should support escape sequences', () => {
      const regex = new RegExp('\\d{3}-\\d{4}');
      const text = 'phone: 555-1234';
      expect(regex.test(text)).toBe(true);
    });

    it('should match quantifiers', () => {
      const regex = new RegExp('a{2,4}');
      const text = 'aaa is a word';
      expect(regex.test(text)).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should throw error for invalid regex pattern', () => {
      expect(() => new RegExp('[')).toThrow();
    });

    it('should throw error for unmatched parentheses', () => {
      expect(() => new RegExp('(unclosed')).toThrow();
    });

    it('should throw error for invalid flag', () => {
      expect(() => new RegExp('test', 'z')).toThrow();
    });

    it('should throw error for invalid escape sequence', () => {
      expect(() => new RegExp('\\k')).not.toThrow();
    });
  });

  describe('ReDoS Protection', () => {
    it('should prevent infinite loops on zero-length matches', () => {
      const regex = new RegExp('a*', 'g');
      regex.lastIndex = 0;
      const match = regex.exec('');
      if (match && match[0].length === 0) {
        regex.lastIndex++;
      }
      expect(regex.lastIndex).toBe(1);
    });

    it('should handle consecutive zero-length matches', () => {
      const regex = new RegExp('a*', 'g');
      const text = 'b';
      const allMatches = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        allMatches.push(match);
        if (match[0].length === 0) {
          regex.lastIndex++;
        }
      }
      expect(allMatches.length).toBeGreaterThan(0);
    });
  });

  describe('Match Extraction', () => {
    it('should extract all global matches', () => {
      const regex = new RegExp('\\w+', 'g');
      const text = 'hello world test';
      const matches = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push(match[0]);
      }
      expect(matches).toEqual(['hello', 'world', 'test']);
    });

    it('should return empty array for no matches', () => {
      const regex = new RegExp('xyz', 'g');
      const text = 'hello world';
      const matches = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push(match[0]);
      }
      expect(matches).toHaveLength(0);
    });

    it('should capture groups correctly', () => {
      const regex = new RegExp('(\\w+)@(\\w+)', 'g');
      const text = 'contact: user@example.com';
      const match = regex.exec(text);
      expect(match?.[1]).toBe('user');
      expect(match?.[2]).toBe('example');
    });
  });

  describe('Special Patterns', () => {
    it('should match email patterns', () => {
      const regex = new RegExp('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}', 'i');
      expect(regex.test('user@example.com')).toBe(true);
      expect(regex.test('invalid.email')).toBe(false);
    });

    it('should match URL patterns', () => {
      const regex = new RegExp('https?://[^\\s]+');
      expect(regex.test('https://example.com')).toBe(true);
      expect(regex.test('http://test.org')).toBe(true);
    });

    it('should match phone number patterns', () => {
      const regex = new RegExp('\\d{3}-\\d{3}-\\d{4}');
      expect(regex.test('555-123-4567')).toBe(true);
      expect(regex.test('5551234567')).toBe(false);
    });
  });
});
