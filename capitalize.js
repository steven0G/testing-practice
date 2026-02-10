function capitalize(str) {
    if (str === null) {
        return null;
    }
    if (str === undefined || typeof str === "number" || typeof str === boolean) {
        return undefined;
    }
    if (str.length == 0) {
        return str;
    }
    let words = str.split(" ");

    return words.map(word => {
        return word[0].toUpperCase() + word.slice(1, word.length);
    }).join(" ");


    
    
}

export { capitalize };
