function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    const remainingTime = seconds - 1;
    callback(remainingTime);
  }, 1000);
}

checkTimeLeftCallback(5, (remainingTime) => {
  console.log("Remaining time:", remainingTime);
});
