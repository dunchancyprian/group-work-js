// Display digital clock

function updateClock() {

    const now = new Date();

    const time =
        now.getHours() + ":" +
        now.getMinutes() + ":" +
        now.getSeconds();

    document.getElementById("clock").textContent = time;
}

setInterval(updateClock, 1000);

updateClock();


// Typewriter effect

const message =
"Welcome to our Student Portfolio Website";

let index = 0;

function typeWriter() {

    if (index < message.length) {

        document.getElementById("typewriter").textContent +=
            message.charAt(index);

        index++;

        setTimeout(typeWriter, 100);
    }
}

typeWriter();