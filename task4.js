const startTime = new Date();
const endTime = new Date(startTime.getTime() + 10000);

const remainingSeconds = Math.round((endTime - startTime) / 1000);

console.log(remainingSeconds);
