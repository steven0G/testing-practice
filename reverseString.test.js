import { reverseString } from "./reverseString.js";



test("Reversed a string" ,() => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("melon")).toBe("nolem");
});

test("Reversed two words", () => {
    expect(reverseString("hello world")).toBe("olleh dlrow");
});

test("Reversed three words", () => {
    expect(reverseString("the odin project")).toBe("eht nido tcejorp");
});


test("Work with numbers", () => {
    expect(reverseString("12345")).toBe("54321");
})

test("Shouldn't only accept string type", () => {
    expect(() => reverseString(12345)).toThrow("Input should only be a string");
    expect(() => reverseString(NaN)).toThrow("Input should only be a string");
    expect(() => reverseString(null)).toThrow("Input should only be a string");
    expect(() => reverseString(undefined)).toThrow("Input should only be a string");
});


test("Work with multiple type of characters", () => {
    expect(reverseString("hello123 49.alo")).toBe("321olleh ola.94");
})