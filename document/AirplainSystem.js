const prompt = require("prompt-sync")();
 
const capacity = 10
airplainStorage = [false,false,false,false,false,false,false,false,false,false]
totalBooked = 0;


while(totalBooked < 10){
let seatAssigned = false;
let userChoice = prompt("Type 1 for First Class or 2 for Economy ");
let seatNumber = 0;


switch(userChoice){
case "1":
	for(let index = 0; index <= 4; index++){
		if(airplainStorage[index] === false){
		airplainStorage[index] = true;
	
		seatAssigned = true;
		
		seatNumber = index + 1
		totalBooked += 1;
		console.log("First Class Boarding Pass. Seat: " + seatNumber );
		break;
		}
	}
	if(seatAssigned === false){
	let userChoiceFull = prompt("First Class is full. Would you accept Economy? (Yes/No)")
	if(userChoiceFull === "Yes"){
		for(let index = 5; index <= 9; index++){
		if(airplainStorage[index] === false){
		airplainStorage[index] = true;
		
		seatAssigned = true;
		
		seatNumber = index + 1
		totalBooked += 1;
		console.log("Economy Boarding Pass. Seat: " + seatNumber);
		break;
		}

		
		}
		}
	else if(userChoiceFull === "No"){
		console.log("Next flight leaves in 3 hours.");
	}
		
	}
	
	break;
	
case "2":
	for(let index = 5; index <= 9; index++){
		if(airplainStorage[index] === false){
		airplainStorage[index] = true;
		seatAssigned = true;
		seatNumber = index + 1;
		totalBooked += 1;
		console.log( "Economy Boarding Pass. Seat: " + seatNumber);
		break;
		}
		}
	if(seatAssigned === false){
	let userChoiceFullSecond = prompt("Economy is full. Would you accept First Class? (Yes/No)")
	if(userChoiceFullSecond === "Yes"){
		for(let index = 0; index <= 4; index++){
		if(airplainStorage[index] === false){
		airplainStorage[index] = true;
		seatNumber = index + 1
		seatAssigned = true;
		totalBooked += 1;
		console.log( "First Class Boarding Pass. Seat: " + seatNumber);
		break;
		
		}
		}
		}
	else if(userChoiceFullSecond === "No"){
		console.log("Next flight leaves in 3 hours.");
	}
		
	
	}
	break;
	
default:
	console.log("Invalid choice, please try again.");
	
}
}
console.log("flight is completely full once all 10 seats are booked!");

