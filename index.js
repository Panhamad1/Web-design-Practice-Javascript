function challenge1(width, height) {
    let rectangleString = '';
    // Your code
    if (width <= 0 || height <= 0) {
        return rectangleString;
    }
	for(let i = 0; i < height; i++){
        for(let j = 0; j < width; j++){
            rectangleString += '*'; 
        }
        rectangleString += "\n";
    }
    return rectangleString;
}
function challenge2(arr){
    for(let i = 0; i < Math.floor(arr.length/2); i++){
        let temp = arr[i];
        arr[i] = arr[arr.length - i - 1];
        arr[arr.length - i - 1] = temp;
    }
    return arr;
}

function challenge3(arr){
    let avg = 0;
    for(let i = 0; i < arr.length; i++){
        avg += arr[i];
    }
    return avg/arr.length;
}
function challenge4(text,char){
    let count = 0;
    for(let i = 0; i < text.length; i++){
        if(text[i] == char){
            count++;
        }
    }
    return count;
}
function challenge5(text){
    let amount = 0;
    for(let i = 0; i < text.length; i++){
        if(text[i] == " "){
            amount++;
        }
    }
    return ++amount;
}
function challenge6(arr){
    let count = [0,0,0];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] == 'A'){
            count[0]++;
        } else if(arr[i] == 'B'){
            count[1]++;
        } else{
            count[2]++;
        }
    }
    if(count[0] > count[1]){
        if(count[0] > count[2]){
            console.log("A is the winner");
        } else if(count[0] < count[2]){
            console.log("C is the winner");
        } else{
            console.log("A and C are both winner");
        }
    } else if(count[0] < count[1]){
        if(count[1] > count[2]){
            console.log("B is the winner");
        } else if(count[1] < count[2]){
            console.log("C is the winner");
        } else {
            console.log("B and C are both winner");
        }
    } else {
        if((count[0] == count[1]) && count[0] == count[2]){
            console.log("A and B and C are all winner");
        } else{
            console.log("A and B are both winner");
        }
    }
}
let arr = ['A','B','A','C','B','C'];
challenge6(arr);
