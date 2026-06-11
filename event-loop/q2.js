console.log('script');//synchronous
setTimeout(() => console.log('1'), 0);//macrotask
Promise.resolve().then(() => console.log('2'))//microtask
.then(() => console.log('3'))
.then(() => console.log('4'));
console.log('End');//synchronous