console.log('Start');

setTimeout(() => {
  console.log('setTimeout 1');
}, 0);

new Promise((resolve) => {
  console.log('promise start 1');
  resolve();
}).then(() => {
  console.log('promise then 1');
});

setTimeout(() => {
  console.log('setTimeout 2');
}, 0);

new Promise((resolve) => {
  console.log('promise start 2');
  resolve();
}).then(() => {
  console.log('promise then 2');
});

console.log('End');