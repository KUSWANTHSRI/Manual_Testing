 name1="aaia";
 result ="";
 vowles=['a','e','i','o','u']

let uniquevowels=0;

count=0;

for(let i=0;i<vowles.length;i++){
    count=0;
    for(let j=0;j<name1.length;j++){
        if(vowles[i]===name1[j]){
            count++;
        }
    }
    // console.log(count)
    if(count==1){
        uniquevowels++;
        
    }
}
console.log(uniquevowels)

// console.log(duplicatevowles.length)