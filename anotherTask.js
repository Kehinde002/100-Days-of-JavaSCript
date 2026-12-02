const prompt = require("prompt-sync")({sigint: true});

const sort = function(array){
for(let  smallestIndex = 0; smallestIndex < array.length; smallestIndex++){
    for(let swappingIndex = smallestIndex + 1; swappingIndex < array.length; swappingIndex++){
        if(array[swappingIndex] < array[smallestIndex]){
        let temp = array[swappingIndex];
        array[swappingIndex] = array[smallestIndex];
        array[smallestIndex] = temp;
        }
        }
        }
        return array;
    
}

const mode = function(array){
let highestCount = 0;
let mode = array[0];
for(let  targetIndex = 0; targetIndex < array.length; targetIndex++){
    let count = 0;
    for(let checkIndex = targetIndex  + 1; checkIndex < array.length; checkIndex++){
        if(array[targetIndex] === array[checkIndex]){
             count++;        
            }
        
        }
         if(count > highestCount){
            highestCount = count;
            mode = array[targetIndex];
            }
}
return mode;
}



 



let index = 0;
let sentinel = "done";
let userInput = "";
const newArray = [];
let sum = 0;
let count = 0;
let average = 0;
let  median = 0;



while(userInput !== "done"){
	userInput = prompt("Enter a number:  ");
	if(userInput !== "done"){
	sum  += Number(userInput);
	newArray[index] = userInput * 2;
	}
	console.log(sum);
	console.log(newArray);
	index++;
	count++;
	if(userInput === "done"){
	    continue;
	}
	}
	average = sum/index;
	let sorted = sort(newArray);
	let low = sorted[0];
	let high = sorted[sorted.length-1];
	let frequent = mode(newArray);
	
	median = (low + high)/2;
	console.log("mean: " ,average);
	console.log("median: " ,newArray[median]);
	console.log("mode: " ,frequent);
	
	

return newArray;
