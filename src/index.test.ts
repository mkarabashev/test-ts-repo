import { add, subtract } from './index';

describe('add', () => {
    it('should add two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('should add a negative and a positive number', () => {
        expect(add(-1, 1)).toBe(0);
    });

    it('should add two negative numbers', () => {
        expect(add(-2, -3)).toBe(-5);
    });
});

describe('subtract', () => {
    it('should subtract a positive number from another positive number', () => {
        expect(subtract(5, 3)).toBe(2);
    });

    it('should subtract a negative number from a positive number', () => {
        expect(subtract(1, -1)).toBe(2);
    });

    it('should subtract two negative numbers', () => {
        expect(subtract(-3, -5)).toBe(2);
    });
});