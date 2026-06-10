console.log("Start");
// const btn = document.getElementById('btn');

// btn.addEventListener('click', function() {
//     alert('Button clicked!');
//     console.log('Button clicked!');
// });

// http://127.0.0.1:5500/home.html

function fetchUsers(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error fetching users:', error);
    });
}


fetchUsers();

function returnPromise(){
    return new Promise((resolve, reject) => {
        const timer = 2000; // 2 seconds
        setTimeout(() => {
            resolve("Promise resolved!");
        }, timer);
    }
    );
}
returnPromise()

console.log(returnPromise());

