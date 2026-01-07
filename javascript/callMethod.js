const movieInfo = {
  getDetails: function (rating, languge) {
    return (
      this.title +
      " directed by " +
      this.director +
      " with rating " +
      rating +
      " in " +
      languge
    );
  },
};

const movie = {
  title: "Inception",
  director: "Christopher Nolan",
};

console.log(movieInfo.getDetails.call(movie, "8", "English"));
// Expected output: "Inception directed by Christopher Nolan with rating 8 in English"
