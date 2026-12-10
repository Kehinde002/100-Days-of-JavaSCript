 const prompt = require("prompt-sync")();

		
const emptyArray = (rows, column)=>{
    let array = [];
    for (let index = 0; index < rows; index++) {
        array[index] = [];
        for (let count = 0; j < column; count++) {
            array[index][count] = null;
        }
    }
    return array;
}
		

const store=(studentScore,  student,  quiz)=>{
	    for(int row = 0; row < student ; row++){
	    console.log("Student " + (row + 1));
	        for(let column = 0; column < quiz ; column++){
	          console.log("quiz " + column );
	          
	        System.out.println("Enter scores: ");
	        let scores = Number(prompt("Enter scores: "));
	        if(scores > 100){
	          continue;
	        }
	        
	        studentScore[row][column] = scores;
	  
	} 
}
return studentScore;
}



//                                                    2               3
const average = (studentScore,student, quiz)=>{
    let averageStudent = 0;
    let averageQuiz = 0;
    let sumColumn = 0;
    let sumRow = 0;
    let quizAverageArray  = []
    
    		for(let row = 0; row < quiz; row++){
    		  averageQuiz = 0;
    		  sumRow = 0;
    		  console.log("Student " + (row + 1));
	        
	      				 
	      
				    for(let pairCounter = 0; pairCounter < student; pairCounter++){
              sumRow += studentScore[pairCounter][row];
                averageQuiz = sumRow/ student ;
                
              
           }
           
           quizAverageArray[row] = averageQuiz;
                
                
		         
  }
          
          
           
    
    return quizAverageArray;
  }
  
const bestAverage = (let quizAverageArray,  quiz)=>{
  let largest = quizAverageArray[0];
    for(let index = 0; index < quizAverageArray.length; index++){
      if(quizAverageArray[index] > largest){
          largest = quizAverageArray[index];
      }
    }
    return largest;
}
}
    
    
let studentCount = Number(prompt("Enter number of Student: "));
		
console.log("Enter number of quizzes taken: ");
let quizTaken = Number(prompt("Enter number of Student: "));
		
		

		
let studentScore = emptyArray(studentCount,quizTaken);
		
		
let  result = store(studentScore, studentCount,quizTaken);
let averageOfQuiz = average(result , studentCount,quizTaken);
let highestAverage = bestAverage;
console.log(result);
console.log(averageOfQuiz);
