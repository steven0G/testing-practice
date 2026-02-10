import { capitalize } from "./capitalize.js";

test("First Character is UPPERCASE (1)", () => {
    expect(capitalize("hello")).toBe("Hello");
});


test("First Character is UPPERCASE (2)", () => {
    expect(capitalize("me")).toBe("Me");
});


test("Capitalize two words", () => {
    expect(capitalize("hello world")).toBe("Hello World");

});

test("Can work with empty string", () => {
    expect(capitalize("")).toBe("");
});

test("Capitalize three words", () => {
    expect(capitalize("the odin project")).toBe("The Odin Project");
});

test("Shouldn't work with numbers", () => {
    expect(capitalize(23)).toBeUndefined();
})

test("Return Undefined if the input is undefined", () => {
    expect(capitalize(undefined)).toBeUndefined();
})

test("Return Null if the input is Null", () => {
    expect(capitalize(null)).toBeNull();
});


test("Can handle mixed type of characters", () => {
    expect(capitalize("23hello, world")).toBe("23hello, World");
});


test("Shouldn't work with boolean", ()=> {
    expect(capitalize(true)).toBeUndefined();
});