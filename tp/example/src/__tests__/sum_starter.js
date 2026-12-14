import { sum } from "../sum";

test('small numbers', () => {
  expect(sum(1, 4)).toEqual(5);
});

test('too big numbers', () => {
    expect(() => sum(14, 4)).toThrow("not small numbers");
});
  