// for(let i=1; i<=5; i++){
//     for(let j=1; j<=5; j++){
//         if(i==1 || j==1 || i==5 || j==5 || i==j || i+j==6){
//             document.writeln("*")
//         }
//         else{
//             document.writeln("&nbsp&nbsp")
//         }
//     }
//     document.writeln("</br>")
// }

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//             document.writeln((i+j)%2==0?0:1)
//     }
//     document.writeln("</br>")
// }


// let a=1
// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.writeln(a++);
//     }
//     document.writeln("</br>")
// }


// let a=1;
// for (let i = 1; i <= 4; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.writeln(j)
        
//     }
//     // for(let j=4;j>=i;j--){
//     //     document.writeln(j)
//     // }
//     document.writeln("</br>")
// }






// let org = 123;
// let num = org;

// let rev = 0;
// while(num!=0){
//     let rem = num%10;
//     rev = rev*10+rem;
//     num = Math.floor(num/10);
// }




// function abc(f,c){
    
//     document.writeln(c(9/5) + 32,(f - 32) * 5/9);
// }

// abc(60,80);


// let arr = [1,2,3,4,5];






// //clouser function
// function app(){
//     let a = 40;
    
//     return function (){
//         let b = 20;
//         console.log(a+b);
//     }
// }

// let a1 = app();
// a1();


// function greet(name){
//     setTimeout(function(){
//         console.log("Hello " + name);
//     }, 2000);
// }
// greet("vinit");


// console.log(a1);
// let a1 = "hello";

// console.log(a2);
// var a2 = "hello";

// console.log(0==false);
// console.log(0===false);


// let a=10;
// if(a=5){
//     console.log(a);
//     console.log("hello");
// }
// else{
//     console.log("me");
// }

// for(var i=1;i<=3;i++){
//     setTimeout(()=>{
//         console.log(i);
//     },2000);
// }


// let arr = [1,2,3];
// arr.length=0;
// console.log(arr);

// console.log("5"+3);
// console.log("5"*3);
// console.log("5"-3);
// console.log("5"/3);
// console.log(5+10+"1"+5+10);

// console.log(5+true);
// console.log(5+false);
// console.log(0.1+0.2);

// let a=10;
// let b=11;
// let c = a++ > b-- || ++a < b--;
// console.log(a,b,c);

console.log("5"-4*false);

console.log(5|4);
console.log(5&4);
console.log(5^4);
console.log(5<<1);
console.log(5>>4);
console.log(~5);
