const movieRating = new Promise((resolve, reject) => {
  let rating = 4.5;
  if (rating >= 4) {
    resolve("Good Movie");
  } else {
    reject("Waste of time");
  }
});

//calling promise
movieRating
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
