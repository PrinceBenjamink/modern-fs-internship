console.log('Start');

new Promise((resolve) => {
  console.log('promise start');
  setTimeout(() => {
    console.log('setTimeout inside promise');
    resolve();
  },  0);
}).then(() => {
  console.log('promise then');
});

console.log('End');