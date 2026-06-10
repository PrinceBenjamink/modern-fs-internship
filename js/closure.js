// function fun1(){
//     var b = 20;
//     function fun2(){
//         var a = 100;
//         function fun3(){
//             console.log(a,b);
//         }
//         fun3();
//     }fun2();
// }

// fun1();

// function fun1(){
//     var a = 10;
//     function fun2(){
//         return a;
//     }
//     return fun2;
// }

// // console.log(fun1()());
// const output1 = fun1();
// const output2 = output1();
// console.log(output1);
// console.log(output2);

// function outer(a){
//     var b = 10;
//     console.log("outer function:",a,b);
//     function inner(){
//         var a = 100;
//         var b = 200;
//         console.log("inner function:",a,b);
//     }
//     return inner;
// }

// const innerFunction = outer(5);
// innerFunction();

// console.log(outer(5)());

// function closures(){
//     var i = 10;
//     console.log("Start");
//     return setTimeout(function(){
//         console.log(i);
//     },4000);
//     console.log("End")

// }

// closures();

// task:
// print numbers from 1 to 5:
// 1 should be after a sec and 2 should be after 2 sec and so on

// function print() {
//     for (let i = 1; i <= 5; i++) {
//         setTimeout(function(){
//             console.log(i);
//         },i*1000);
//     }
// }

// print();

function printNums() {
  for (var i = 1; i <= 5; i++) {
    function xyz(j) {
      setTimeout(function () {
        console.log(j);
      }, j * 1000);
    }
    xyz(i);
  }
}

printNums();
