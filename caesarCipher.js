function caesarCipher(str, shift) {   
    let words = str.split(" ");
    return words.map(word => {
      let result = "";
      for (let i = 0; i < word.length; i++) {
         result += _shiftLetter(word[i], shift);

        }
     return result;
    }).join(" ");
 
    
}


function _shiftLetter(letter, shift) {
       
    let alphabets = "abcdefghijklmnopqrstuvwxyz";
    let uppercaseAlphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (alphabets.includes(letter)) {
        const index = alphabets.indexOf(letter);
        let newIndex = (index % alphabets.length) + shift;
        if (newIndex >= alphabets.length) {
            newIndex = newIndex - alphabets.length;
        };
        const cipher = alphabets[newIndex];
        return cipher;
    } 
    if (uppercaseAlphabets.includes(letter)) {
        const index = uppercaseAlphabets.indexOf(letter);
        let newIndex = (index % uppercaseAlphabets.length) + shift;
        if (newIndex >= uppercaseAlphabets.length) {
            newIndex = newIndex - uppercaseAlphabets.length;
        };
        const cipher = uppercaseAlphabets[newIndex];
        return cipher;
    } else {
        return letter;
    }

}
/*
    shift alphabets based on the number of shift
    cipher(abc,1) => bcd

    cipher("AbC",1) => BcD;

    components of ciphertext

    well it need to have plaintext
    it need to have shift
    it need to track the index of alphabets
    it needs to check if its an alphabet or not. if its not it should remain the same;


    initial plan:
    - there will be these functions:
        shiftCharacter. this will handle the logic of shifting
        cipherText - thiw will the main function that handle the entire logic of cipher text and utilize shiftchar


*/

function shiftCase(shift, wordCase="lowercase") {

    let alphabets = "abcdefghijklmnopqrstuvwxyz";
    if (wordCase="uppercase") {
        alphabets = alphabets.toUpperCase();
    }
  
}

export { caesarCipher }