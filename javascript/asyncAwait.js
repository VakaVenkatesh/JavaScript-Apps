const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;
    if (rating >= 4) {
      resolve("Good Movie");
    } else {
      reject("Waste of time");
    }
  });
};

//How to call Promise with AsyncAvoid
const movieResult = async () => {
  try {
    let message = await movieRating();
    console.log(message);
  } catch (error) {
    console.log(error);
  }
};

movieResult();
