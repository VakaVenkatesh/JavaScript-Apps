const bookTicket = () => {
  return new Promise((resolve, reject) => {
    resolve("Ticket Booked. ");
  });
};
const popcorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Buy Popcorn. ");
  });
};
const coke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Get Coke.");
  });
};

bookTicket()
  .then((message) => popcorn(message))
  .then((message) => coke(message))
  .then((message) => {
    console.log("Movie. " + message);
  })
  .catch((error) => {
    console.log("Error: " + error);
  });
