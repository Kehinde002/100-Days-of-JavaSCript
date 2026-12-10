const leetcode = (number) =>{
if(number < 0){
    number = number * -1;
}
let temp = number;
let digit = 0;
let array = [];
let secondArray = [];
let sumOfSum = 0;
let index = 0;
let indexSecond = 0;
let secondDigit = 0;
let tempSum = 0;
let newSum = 0;
while(temp > 0){
	digit = temp % 10;
	temp = Math.floor(temp/10);
	array[index] = digit;
	index++;
}
for(let index = 0; index < array.length; index++){
	sumOfSum += array[index];
	tempSum = sumOfSum;
}
	if(tempSum > 9){
	    while(tempSum > 0){
		    secondDigit = tempSum % 10;
		    tempSum = Math.floor(tempSum / 10);
		    secondArray[indexSecond] = secondDigit;
		    indexSecond++;
		}
		for(let index = 0; index < secondArray.length; index++){
	        newSum += secondArray[index];
                }
                return newSum;
		
		}
	else {
		return sumOfSum;
	}
	
	
		

	}
	
	



let userInput = leetcode(-38);
console.log(userInput);

