function calculator() {
    const add = (a,b=0) => {
        if (a === undefined || a == null ||  b === null || isNaN(a) || isNaN(b)) {
            throw new Error("Inputs should be numbers");
        }
        return Number(a)  + Number(b);
    };
    const substract = (a,b=0) => {
        if (a === undefined || a == null || b === null|| isNaN(a) || isNaN(b)) {
            throw new Error("Inputs should be numbers");
        }
        return a - b;
    };
    const divide = (a,b=1) => {
        if (a === undefined || a == null || b === null|| isNaN(a) || isNaN(b)) {
            throw new Error("Inputs should be numbers");
        }
        if (b == 0) {
            throw new Error("Error can't divide by zero");
        }
        return a/b;
    };
    const multiply = (a,b=1) => {
        if (a === undefined || a == null || b === null|| isNaN(a) || isNaN(b)) {
            throw new Error("Inputs should be numbers");
        }
        return a * b;
    };

    return { add, substract , divide, multiply };
}

export { calculator };