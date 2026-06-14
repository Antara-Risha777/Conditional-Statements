// if
let mark = 40;
if (mark >= 33){
    console.log("You are pass.");
}

// if...else
let age=16;
if (age>=18){
    console.log("You are an adult.");
} else{
    console.log("You are a minor.")
}

// else...if
let temp= 42;
if (temp>=40){
    console.log("Very Hot");
} else if(temp>=30){
    console.log("Hot");
} else if(temp>=20){
    console.log("Warm");
} else if(temp<=19){
    console.log("Cold");
}

// Nested Operator
let marks=90;
let attendence=70;
if (marks>=50){
    if (attendence>=75){
        console.log("Pass")
    } else{
        console.log("Attendence Shortage")
    }
} else{
    console.log("Fail")
}

// Switch
let a=10;
let b=5;
let operator="/";
switch (operator){
    case "+":
        console.log(a+b);
        break;
    case "-":
        console.log(a-b);
        break;
    case "*":
        console.log(a*b);
        break;
    case "/":
        console.log(a/b);
        break;
    default:
        console.log("Invalid Operator");
    
}