import { add, subtract } from './index';

describe('add', () => {
    it('should add two positive numbers correctly', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('should add a positive and negative number correctly', () => {
        expect(add(-1, 4)).toBe(3);
    });

    it('should add two negative numbers correctly', () => {
        expect(add(-2, -3)).toBe(-5);
    });
});

describe('subtract', () => {
    it('should subtract a number from another correctly', () => {
        expect(subtract(5, 2)).toBe(3);
    });

    it('should handle negative results correctly', () => {
        expect(subtract(-1, -4)).toBe(3);
    });
});
