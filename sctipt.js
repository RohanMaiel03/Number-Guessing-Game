let x = Math.floor((Math.random() * 100) + 1);

let guess = document.getElementById("guess");
let reset = document.getElementById("restart");
reset.addEventListener("click", function () {
    location.reload();
});

guess.addEventListener("click", function () {
    let number = document.getElementById("num").value;
    let message = document.querySelector(".result-box");
    let left = document.querySelector(".guesses-left").innerHTML;
    let replace = Number(left.replace(/\D/g, ""));


    if (number < x) {
        message.innerHTML = "Your guess is too low!";
        left = replace - 1
        if (left == 0) {
            message.innerHTML = "Game Over! The correct number was " + x;
        }
        left = document.querySelector(".guesses-left").innerHTML = "Guesses Left:" + left;
    }
    else if (number > x) {
        message.innerHTML = "Your guess is too high!";
        left = replace - 1;
        if (left == 0) {
            message.innerHTML = "Game Over! The correct number was " + x;
        }
        left = document.querySelector(".guesses-left").innerHTML = "Guesses Left:" + left;

    }
    else if (number == x) {
        message.innerHTML = "Congratulations! You guessed it right!";
    }
    else {
        message.innerHTML = "Please enter a valid number between 1 and 100.";
    }


    //window.alert(replace);
    //window.alert(message);
    //window.alert(number);
});

//console.log(x);