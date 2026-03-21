import { add, subtract } from './index';

describe('add', () => {
    it('should add two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });
    it('should add a negative number and a positive number', () => {
        expect(add(-1, 4)).toBe(3);
    });
});

describe('subtract', () => {
    it('should subtract two positive numbers', () => {
        expect(subtract(5, 2)).toBe(3);
    });
    it('should subtract a negative number and a positive number', () => {
        expect(subtract(-3, -1)).toBe(-2);
    });
});