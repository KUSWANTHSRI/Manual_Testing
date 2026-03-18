let names :string[] =["Sachin","kuswnath","Anu","Keerhi","Jyothi ","Nivya","Babu"]
console.log("Name Array ",names)

for(let iteration:number=0;iteration<names.length;iteration++){
    console.log(`Name at index ${iteration} is ${names[iteration]}`)
}

// to create read only array 

let numbers:readonly number[] =[1,2,3,3,4,5,6,7,8]


let newArray=numbers.map((value,index)=> value*2

)

console.log(newArray)
let oddArray=numbers.filter((value,index)=>value%2!=0);
console.log("Filtered array" ,oddArray)

let sum=numbers.reduce((accumulator,currentvalue)=>accumulator+currentvalue,0)
console.log("sum of the values",sum)