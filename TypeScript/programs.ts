

//remove the duplicate vowels from the string 

let name1:string="correspondence";
let result:string="";
let vowles=['a','e','i','o','u']

let duplicatevowles=[]
 count=0;

for(let i=0;i<vowles.length;i++){
    count=0;
    for(let j=0;j<name1.length;j++){
        if(vowles[i]===name1[j]){
            count++;
        }
    }
    // console.log(count)
    if(count>0){
        duplicatevowles[duplicatevowles.length]=vowles[i];
    }
}

// console.log(duplicatevowles)
let isnotduplicate=true;
for(let i=0;i<name1.length;i++){
    isnotduplicate=true;
    for(let j=0;j<duplicatevowles.length;j++){
        if(name1[i]===duplicatevowles[j]){
            isnotduplicate=false;
            break;
        }
    }
    if(isnotduplicate){
        result+=name1[i];

    }
}
console.log(result)



let array:number [] =[8,5,3,1,2]

for(let i=0;i<array.length;i++){
    for(let j=0;j<array.length;j++){
        if(array[j+1]<array[j]){
            let temp=array[j];
            array[j]=array[j+1]
            array[j+1]=temp;

        }
    }
}
console.log(array)



