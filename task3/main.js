let email = "mulk@gmail.com";
let password = "12345";
let attempts = 3;

function runLoginAttempts() {
    while (attempts > 0) {
        x = prompt("Enter your email:");
        y = prompt("Enter your password:");

        if (x === email && y === password) {
            console.log("Done");
            break;
        }

        attempts--;
        console.log("Wrong! Attempts left: " + attempts);
    }

    if (attempts === 0) {
        console.log("Wait 30 s then you can try again");
        setTimeout(() => {
            attempts = 3;
            runLoginAttempts();
        }, 30000);
    }
}

runLoginAttempts();



