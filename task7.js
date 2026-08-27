function buggyCountdown() {
  let seconds = 5;
  const timer = setInterval(() => {
    console.log(seconds);
    if (seconds > 0) {
      clearInterval(timer);
    } else {
      seconds--;
    }
  }, 1000);
}

function correctedCountdown() {
  let seconds = 5;
  const timer = setInterval(() => {
    console.log(seconds);
    if (seconds === 0) {
      clearInterval(timer);
    } else {
      seconds--;
    }
  }, 1000);
}

buggyCountdown();
correctedCountdown();
