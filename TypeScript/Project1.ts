let timeminutes :number=10;
let timehours:number=30;

let examminutes:number=9;
let examhours:number=30;

let examtime:number =examminutes+examhours*60;
let arrivaltime:number=timeminutes+timehours*60;

if(arrivaltime===examtime){
    console.log("ON TIMe")
}
else if(arrivaltime<examtime){
    console.log("Early ")
}
else{
    console.log("Late")
}
