function  addNumbers(){
    let number1: number=10;
    let number2:number=20;
    console.log(number1+number2);
}

addNumbers()

function subNumbers(num1: number,num2:number){
    console.log(num1-num2);
}
subNumbers(20,30)


function mutiplaynumbers(num1:number,num2:number):number
{
    return num1*num2;
}
console.log(mutiplaynumbers(10,20));

function PersonInfo(name:string,age:number,city :string){

    if(age){
        console.log(`Name :${name} , age :${age} , city ${city}`)
    }
}

PersonInfo("kuswanth",21,"bhimavaram");
