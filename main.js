function addition(x,y){
  sum = x + y
  console.log(`Addition: ${sum}`)
}

function subtraction(x,y){
  minus = x - y
  console.log(`Subtraction: ${minus}`)
}

function multiplication(x,y){
  multi = x * y
  console.log(`Multiplication: ${multi}`)
}

function division(x,y){
  div = x / y
  if (y === 0){
    console.log("Error you cannot divide by 0")
  } else {
     console.log(`Division: ${div}`)    
  }
}
