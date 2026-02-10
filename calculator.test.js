import { calculator } from "./calculator.js";

const calculateNum = calculator();
test("Sum two numbers", () => {
    expect(calculateNum.add(1,2)).toBe(3);
    expect(calculateNum.add(2,2)).toBe(4);
});

test("Can calculate even if one of the argument is null", () => {
    expect(calculateNum.add(1)).toBe(1);
    expect(calculateNum.add(2)).toBe(2);
    expect(calculateNum.substract(9)).toBe(9);
    expect(calculateNum.divide(20)).toBe(20);
    expect(calculateNum.multiply(20)).toBe(20);
});

test("Can calculate numbers that is a typeof string", () => {
    expect(calculateNum.add("1", 3)).toBe(4);
    expect(calculateNum.add(5, "5")).toBe(10);
    expect(calculateNum.add("10", "10")).toBe(20);
    expect(calculateNum.substract("5", 3)).toBe(2);
    expect(calculateNum.substract(10, "5")).toBe(5);
    expect(calculateNum.substract("10", "10")).toBe(0);
    expect(calculateNum.divide("10", 2)).toBe(5);
    expect(calculateNum.multiply("20", 2)).toBe(40);
});

test("Can work with float numbers", () => {
    expect(calculateNum.add(1.5, 3.5)).toBeCloseTo(5);
    expect(calculateNum.add(6.58, 12.24)).toBeCloseTo(18.82);
    expect(calculateNum.substract(90, 2.9)).toBeCloseTo(87.1);
    expect(calculateNum.substract(120.5, 99.265)).toBeCloseTo(21.235);
    expect(calculateNum.substract(1085.82, 30)).toBeCloseTo(1055.82);
    expect(calculateNum.divide(20.5, 9)).toBeCloseTo(2.27777777);
    expect(calculateNum.divide(20000.5, 8.99)).toBeCloseTo(2224.74972);
    expect(calculateNum.divide(1049.9, 99.11)).toBeCloseTo(10.59328019);
    expect(calculateNum.multiply(10,4.5)).toBe(45);
    expect(calculateNum.multiply(8,4.38)).toBeCloseTo(35.04);

});

test("Throw error if both or one of the input isnt'number", () => {

    expect(() => calculateNum.add(null, 1)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.add(undefined, 10)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.add(NaN, 122)).toThrow("Inputs should be numbers");;
    expect(() => calculateNum.substract(99, null)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.substract(undefined, 99)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.substract(99, NaN)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.divide(99, null)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.divide(undefined, 99)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.divide(99, NaN)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.multiply(99, NaN)).toThrow("Inputs should be numbers");
    expect(() => calculateNum.multiply(undefined, 99)).toThrow("Inputs should be numbers");

    expect(() => calculateNum.add("hello", "laa")).toThrow("Inputs should be numbers");
    expect(() => calculateNum.substract("hello", "laa")).toThrow("Inputs should be numbers");
    expect(() => calculateNum.divide("hello", "laa")).toThrow("Inputs should be numbers");
    expect(() => calculateNum.multiply("hello", "laa")).toThrow("Inputs should be numbers");
});

test("Can handle boolean", () => {
    expect(calculateNum.add(true, false)).toBe(1);
    expect(calculateNum.add(false,false)).toBe(0);
    expect(calculateNum.substract(true, false)).toBe(1);
    expect(calculateNum.substract(false,true)).toBe(-1);
    expect(calculateNum.divide(false, true)).toBe(0);
    expect(calculateNum.multiply(true,false)).toBe(0);
});

test("Substract two numbers", () => {
    expect(calculateNum.substract(2,1)).toBe(1);
    expect(calculateNum.substract(100,9)).toBe(91);
    expect(calculateNum.substract(-20, 8)).toBe(-28);
    expect(calculateNum.substract(-20, -20)).toBe(0);
});

test("Can divide two numbers", () => {
    expect(calculateNum.divide(44,2)).toBe(22);
    expect(calculateNum.divide(5,2)).toBeCloseTo(2.5);

});

test("Throw error if divided by zero", () => {
    expect(() => calculateNum.divide(10,0)).toThrow("Error can't divide by zero");
});


test("Multiply two numbers", () => {
    expect(calculateNum.multiply(2,5)).toBe(10);
    expect(calculateNum.multiply(10,4)).toBe(40);
});