function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    if (seconds <= 0) {
      reject("Time must be greater than 0");
    } else {
      setTimeout(() => {
        resolve(seconds - 1);
      }, 1000);
    }
  });
}

checkTimeLeftPromise(5)
  .then((remainingTime) => {
    console.log("Remaining time:", remainingTime);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
