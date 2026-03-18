


let str1="correspondence"
let str3="";
let count:number=0;

for(let i=0;i<str1.length;i++)
{   count=0;
    for(let j=0;j<str1.length;j++){
        if(str1[i]===str1[j]){
            count++;
        }
    }

    if(count==1){
        str3+=str1[i]
    }
}
console.log(str3)