function analyzeArray(array) {

 const copyArray = array.slice().filter(item => typeof item == "number" && !isNaN(item));
 if (copyArray.length == 0) {
        return;
    }
 let average = Number((copyArray.reduce((prev,current) => prev + current, 0)/copyArray.length).toFixed(2));
 let min = smallestNum(copyArray);


 let max = largestNum(copyArray);
 let length = copyArray.length;
 return {
    average: average,
    min: min,
    max: max,
    length: length
 }
}



function smallestNum(array) {
    if (array.length == 0) {
        return undefined
    } if (array.length == 1) {
        return array[0];
    }
    let copy = array.slice();

    const mid = Math.ceil(copy.length/2);
    const left = smallestNum(copy.slice(0, mid));
    const right = smallestNum(copy.slice(mid, copy.length));

    if (left < right) {
        return left;
    } else {
        return right;
    }
 
}


function largestNum(array) {
    if (array.length == 0) {
        return undefined
    } if (array.length == 1) {
        return array[0];
    }
    let copy = array.slice();

    const mid = Math.ceil(copy.length/2);
    const left = largestNum(copy.slice(0, mid));
    const right = largestNum(copy.slice(mid, copy.length));
   
    if (left > right) {
        return left;
    } else {
        return right;
    }
 
}

export {analyzeArray};