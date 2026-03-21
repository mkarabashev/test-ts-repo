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
  it('should add zero and a positive number', () => {
    expect(add(0, 7)).toBe(7);
  });
  it('should add zero and a negative number', () => {
    expect(add(0, -9)).toBe(-9);
  });
  it('should add two zeros', () => {
    expect(add(0, 0)).toBe(0);
  });
});
describe('subtract', () => {
  it('should subtract a smaller number from a larger number', () => {
    expect(subtract(5, 2)).toBe(3);
  });
  it('should subtract a larger number from a smaller number', () => {
    expect(subtract(2, 5)).toBe(-3);
  });
  it('should subtract zero from a positive number', () => {
    expect(subtract(4, 0)).toBe(4);
  });
  it('should subtract zero from a negative number', () => {
    expect(subtract(0, -6)).toBe(6);
  });
  it('should subtract two zeros', () => {
    expect(subtract(0, 0)).toBe(0);
  });
});