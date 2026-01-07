const movieInfo = {
  movieDetails: function () {
    return this.hero + "  " + this.villain;
  },
};
const salaar = {
  hero: "Prabhas",
  villain: "Prithviraj",
};
const showDetails = movieInfo.movieDetails.bind(salaar);

console.log(showDetails());
// Expected output: "Prabhas  Prithviraj"
