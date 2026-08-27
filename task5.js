const duration = parseInt(process.argv[2]) || 10;
let remainingSeconds = duration;

const timer = setInterval(() => {
  console.log(remainingSeconds);
  if (remainingSeconds === 0) {
    clearInterval(timer);
    process.exit(0);
  } else {
    remainingSeconds--;
  }
}, 1000);

process.stdin.on("data", (data) => {
  const input = data.toString().trim();
  if (input === "cancel") {
    clearInterval(timer);
    console.log("Countdown cancelled");
    process.exit(0);
  }
});
