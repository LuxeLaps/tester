import sum from './sum.js';



describe("sum func test" , () => {
    test('adds 1 + 67 to equal 68', () => {
        expect(sum (1,67)).toBe(68)
    });
    test('adds -89 + 67 to equal -22', () => {
        expect(sum (1,67)).toBe(68);
        // jiii
    });
})
