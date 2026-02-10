function reverseString(str) {
    if (typeof str !== "string") {
        console.log
        throw new Error("Input should only be a string");
    }
    
    let words = str.split(" ");
    return words.map(word => {
            let reversed = "";
            for (let i = word.length - 1; i >= 0; i--) {
                reversed += word[i];
            }
            return reversed;
        }).join(" ");
    


    

}


export { reverseString };