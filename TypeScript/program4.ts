let array:number [] =[8,5,3,1,2]

for(let i=0;i<array.length;i++){
    for(let j=0;j<array.length-i;j++){
        if(array[j+1]<array[j]){
            let temp=array[j];
            array[j]=array[j+1]
            array[j+1]=temp;

        }
    }
}
console.log(array)

