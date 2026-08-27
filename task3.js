let seconds = 5;

const timer = setInterval(() => {
  console.log(seconds);
  if (seconds === 0) {
    clearInterval(timer);
  } else {
    seconds--;
  }
}, 1000);
