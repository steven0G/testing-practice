import { caesarCipher } from "./caesarCipher.js";

test("Shift single letter based on the number of shift", () => {
    expect(caesarCipher("a",3)).toBe("d");
    expect(caesarCipher("c",5)).toBe("h");
});

test("Shift words based on the number of shift", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
    expect(caesarCipher('xyz', 3)).toBe("abc");
    expect(caesarCipher("hello", 1)).toBe("ifmmp");
});


test("he shifted lettercase should follow the original lettercase", () => {
    expect(caesarCipher('HeLLo', 3)).toBe("KhOOr");
});
test("Can Shift words and still maintain punctuations or space", () => {
    expect(caesarCipher("hello world",1)).toBe("ifmmp xpsme");
    expect(caesarCipher("Hello, World!",3)).toBe("Khoor, Zruog!");
    
    
});