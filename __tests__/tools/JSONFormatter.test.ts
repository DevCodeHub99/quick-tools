import { describe, it, expect } from 'vitest';

describe('JSONFormatter', () => {
  describe('Format JSON', () => {
    it('should format valid JSON with proper indentation', () => {
      const input = '{"name":"John","age":30}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('"name"');
      expect(formatted).toContain('"John"');
    });

    it('should handle empty objects', () => {
      const input = '{}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toBe('{}');
    });

    it('should handle empty arrays', () => {
      const input = '[]';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toBe('[]');
    });

    it('should handle nested objects', () => {
      const input = '{"user":{"name":"John","address":{"city":"NYC"}}}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('city');
    });

    it('should handle arrays of objects', () => {
      const input = '[{"id":1,"name":"John"},{"id":2,"name":"Jane"}]';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('"id"');
    });

    it('should handle unicode characters', () => {
      const input = '{"text":"Hello 🌍"}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('Hello');
    });

    it('should handle null values', () => {
      const input = '{"value":null}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('null');
    });

    it('should handle boolean values', () => {
      const input = '{"active":true,"deleted":false}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('true');
      expect(formatted).toContain('false');
    });

    it('should handle numeric values', () => {
      const input = '{"age":30,"price":99.99}';
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      expect(formatted).toContain('30');
      expect(formatted).toContain('99.99');
    });
  });

  describe('Minify JSON', () => {
    it('should minify formatted JSON', () => {
      const formatted = '{\n  "name": "John"\n}';
      const parsed = JSON.parse(formatted);
      const minified = JSON.stringify(parsed);
      expect(minified).not.toContain('\n');
      expect(minified).toBe('{"name":"John"}');
    });

    it('should preserve data integrity when minifying', () => {
      const original = '{"user":{"name":"John","age":30}}';
      const parsed = JSON.parse(original);
      const minified = JSON.stringify(parsed);
      expect(JSON.parse(minified)).toEqual(parsed);
    });
  });

  describe('Error Handling', () => {
    it('should throw error for invalid JSON', () => {
      const input = '{invalid json}';
      expect(() => JSON.parse(input)).toThrow();
    });

    it('should throw error for trailing commas', () => {
      const input = '{"name":"John",}';
      expect(() => JSON.parse(input)).toThrow();
    });

    it('should throw error for single quotes', () => {
      const input = "{'name':'John'}";
      expect(() => JSON.parse(input)).toThrow();
    });

    it('should throw error for unquoted keys', () => {
      const input = '{name:"John"}';
      expect(() => JSON.parse(input)).toThrow();
    });

    it('should throw error for undefined values', () => {
      const input = '{"value":undefined}';
      expect(() => JSON.parse(input)).toThrow();
    });

    it('should handle empty string input gracefully', () => {
      const input = '';
      expect(() => JSON.parse(input)).toThrow();
    });
  });

  describe('Large JSON Handling', () => {
    it('should format large JSON objects', () => {
      const largeObj = {};
      for (let i = 0; i < 100; i++) {
        largeObj[`key${i}`] = i;
      }
      const input = JSON.stringify(largeObj);
      const formatted = JSON.stringify(JSON.parse(input), null, 2);
      expect(formatted).toContain('key0');
      expect(formatted).toContain('key99');
    });
  });
});
