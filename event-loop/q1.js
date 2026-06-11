// synchronous
console.log('script');
// macrotask
setTimeout(() => console.log('1'), 0);
// microtask
Promise.resolve().then(() => console.log('2'));
// synchronous
console.log('End');



order:
synchronous: script
synchronous: End
microtask: 2
macrotask: 1