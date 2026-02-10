import { analyzeArray } from "./analyzeArray.js";


test("Should return average,min ,max ,length", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
           average: 4,
           min: 1,
           max: 8,
           length: 6
    });
})

test("Should be able to handle float numbers", () => {
    expect(analyzeArray([0.2, 0.3, 0.4, 0.5,0.8])).toEqual({
        average: 0.44,
        min: 0.2,
        max: 0.8,
        length: 5
    });
})

test("Should be able to handle negative numbers", () => {
    expect(analyzeArray([-1,0,1,2,3,-3,-3])).toEqual({
        average: -0.14,
        min: -3,
        max: 3,
        length: 7
    });
})

test("Should ignore NaN, Boolean, null, undefined", () => {
    expect(analyzeArray([1,2,3,4,null,undefined,NaN, true])).toEqual({
        average: 2.5,
        min: 1,
        max: 4,
        length: 4
    });
})

test("Return undefined if array is empty", () => {
    expect(analyzeArray([])).toBeUndefined();
})