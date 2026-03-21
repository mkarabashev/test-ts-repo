import { add, subtract } from './index';

describe('add', () => {
    it('should add two numbers', () => {
        expect(add(2, 3)).toBe(5);
    });
});
describe('subtract', () => {
    it('should subtract one number from another', () => {
        expect(subtract(5, 3)).toBe(2);
    });
});