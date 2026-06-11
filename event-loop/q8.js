console.log("1");
setTimeout(() => console.log("2"), 0);
setTimeout(() => console.log("3"), 0);

const p = Promise.resolve();
p.then(() => {
  setTimeout(() => {
    console.log("5");
    setTimeout(() => console.log("7"), 0);
    p.then(() => console.log("6"));
  });

  console.log("4");
});

console.log("8");
