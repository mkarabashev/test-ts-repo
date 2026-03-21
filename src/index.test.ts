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
});
describe('subtract', () => {
    it('should subtract a smaller number from a larger number', () => {
        expect(subtract(5, 3)).toBe(2);
    });
    it('should subtract a larger number from a smaller number', () => {
        expect(subtract(3, 5)).toBe(-2);
    });
    it('should subtract two equal numbers', () => {
        expect(subtract(4, 4)).toBe(0);
    });
});