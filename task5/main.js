let correctEmail = "mulk@gmail.com";
let correctPassword = "1234";

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === correctEmail && password === correctPassword) {
        let q = prompt("How many questions?");
        let score = 0;   

        for (let i = 0; i < q; i++) {
            let a = Math.floor(Math.random() * 10) + 1;
            let b = Math.floor(Math.random() * 10) + 1;
            let ops = ["+", "-", "*", "/"];
            let op = ops[Math.floor(Math.random() * ops.length)];

            let correct;
            if (op === "+") correct = a + b;
            if (op === "-") correct = a - b;
            if (op === "*") correct = a * b;
            if (op === "/") {
                a = a * b;
                correct = a / b;
            }

            let user = prompt(a + " " + op + " " + b);

            if (Number(user) === correct) {
                score++;  
            }
        }

        alert("Your score: " + score + " / " + q); 
    } else {
        alert("Wrong login");
    }
}
