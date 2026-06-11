console.log(a);

var a = 3;
{
    console.log(a);
    var a = 20;
    console.log(a);
}
function a(){
    console.log(a);
    var a = 20;
    console.log(a);
}
a();//TypeError: a is not a function
console.log(a);


// variable and function name are same , both are hosted but function wins here
