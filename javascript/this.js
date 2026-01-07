const employee = {
  firstName: "John Doe",
  lastName: "Smith",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

console.log(employee.fullName());

// Expected output: "John Doe Smith"
