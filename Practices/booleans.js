console.log(3 > 2);
/* 
 For booleans, we have two types of values: true and false.
 It cheecks if the false inouted is true or false. If the input is true, it will return true, and if the input is false, it will return false.
 Comparison operators are used to compare two values. The result of a comparison is a boolean value (true or false). Here are some common comparison operators:
- Greater than (>): Returns true if the left value is greater than the right value.
- Less than (<): Returns true if the left value is less than the right value.       
- Greater than or equal to (>=): Returns true if the left value is greater than or equal to the right value.
- Less than or equal to (<=): Returns true if the left value is less than or equal to the right value.
=== triple equals: Returns true if the left value is equal to the right value and they are of the same type.
!== triple not equals: Returns true if the left value is not equal to the right value or they are of different types.

If-Statements lets us write multiple lines of code that will only run if a certain condition is true. If the condition is false, the code inside the if-statement will not run.
It decides whether or not to run a block of code based on a condition. If the condition is true, the code inside the if-statement will execute. If the condition is false, the code inside the if-statement will be skipped.
*/
if (true) {
  console.log("This code will run because the condition is true.");
} else {
  console.log("This code will not run because the condition is false.");
}
if (false) {
  console.log("This code will not run because the condition is false.");
} else {
  console.log("This code will run because the condition is false..");
}

if (30 >= 16) {
  console.log("You can drive because you are 16 or older.");
} else {
  console.log("You cannot drive because you are younger than 16.");
}

if (10 >= 16) {
  console.log("You can drive because you are 16 or older.");
} else {
  console.log("You cannot drive because you are younger than 16.");
}
/*
After using the If statements and the condition else, we can also use the else if statement to check for multiple conditions. The else if statement allows us to check for additional conditions if the previous conditions were false. If the condition in the else if statement is true, the code inside that block will run. If it is false, the code will move on to the next else if statement or the final else statement.
*/
if (10 >= 16) {
  console.log("YOu cannot download this file because you are younger than 16.");
} else if (15 >= 14) {
  console.log(" You are almost there!");
} else {
  console.log("You can download this file because you are 16 or older.");
}

if (19 <= 18) {
  console.log("You cannot drink alcohol");
} else if (16 <= 15) {
  console.log(" You are almost there!");
} else {
  console.log("You can drink alcohol.");
} //the third condition is run here
/*
  What this does is that it runs a condition that goes thus: if you are older than or you are 18 years of age, you can drink alcohol. 
  THe second condition 'if else' makes another branch, another condition that if you are more than 15, but less than 18, it runs 'you are almost there'. 
  If none of these stated conditions are met, the 'else' condition is run.
*/
if (16 <= 18) {
  console.log("You cannot drink alcohol");
} else if (12 <= 15) {
  console.log(" You are almost there!");
} else {
  console.log("You can drink alcohol.");
} // the first condition is run here
