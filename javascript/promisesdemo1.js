const bubbleGame = new Promise((resolve, reject) => {
  let score = Math.floor(Math.random() * 10) + 1; // Random score between 1 and 10
  console.log(`Your score: ${score}`);
  if (score >= 7) {
    resolve("You Win!");
  } else {
    reject("Try Again!");
  }
});
bubbleGame
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
