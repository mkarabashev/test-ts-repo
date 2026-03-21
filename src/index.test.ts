// src/index.test.ts
import { add, subtract } from './index';

describe('add', () => {
    it('should add two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });
    it('should add a negative number and a positive number', () => {
        expect(add(-1, 4)).toBe(3);
    });
    it('should add two negative numbers', () => {
        expect(add(-2, -3)).toBe(-5);
    });
    it('should handle zero as an input', () => {
        expect(add(0, 0)).toBe(0);
    });
});

describe('subtract', () => {
    it('should subtract two positive numbers', () => {
        expect(subtract(5, 3)).toBe(2);
    });
    it('should subtract a negative number and a positive number', () => {
        expect(subtract(-1, 4)).toBe(-5);
    });
    it('should subtract two negative numbers', () => {
        expect(subtract(-3, -5)).toBe(2);
    });
    it('should handle zero as an input', () => {
        expect(subtract(0, 0)).toBe(0);
    });
});