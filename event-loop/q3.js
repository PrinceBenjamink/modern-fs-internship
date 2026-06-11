console.log('begin');
setTimeout(() => {
    console.log('settimeout 1');
    Promise.resolve().then(() => console.log('promise 1'));
}, 0);



new Promise(function (resolve,reject){
    console.log('Promise 2');
    setTimeout(function () {
        console.log('setTimeout 2');
        resolve('resolve 1');
    })
})
.then(res => {
    console.log('.then 1');
    setTimeout(function () {
        console.log(res);
    })
});