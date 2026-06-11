console.log('Start');//1

setTimeout(() => console.log('setTimeout 1'), 0);//7

new Promise((resolve) => {
  console.log('Promise 1');//2
  resolve();
}).then(() => {
  console.log('then 1');//4
  new Promise((resolve) => {
    console.log('Promise 2');//5
    resolve();
  }).then(() => {
    console.log('then 2');//6
  });
});

console.log('End');//3