let remainingSeconds = 10;

const timer = setInterval(() => {
  console.log("Nodemon Countdown:", remainingSeconds);
  if (remainingSeconds === 0) {
    clearInterval(timer);
  } else {
    remainingSeconds--;
  }
}, 1000);
