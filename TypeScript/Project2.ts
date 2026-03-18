let weight:number=80;
let height:number=18.5;
let BMI:number=weight/(height*height)
if(BMI<18.5){
    console.log("Under Weight ")
}
else if(BMI>18.5 && BMI<25){
    console.log("Noraml weight ")
}
else if(BMI>=25 && BMI<30){
    console.log("Over Weight ")
}
else if(BMI>30){
    console.log("Obesity")
}