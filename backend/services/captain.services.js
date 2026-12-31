
const captainModel = require("../models/captain.models");

const createCaptain = async ({
  fullName,
  email,
  password,
  vehicale
}) => {

  if (
    !fullName?.firstName ||
    !fullName?.lastName ||
    !email ||
    !password ||
    !vehicale?.color ||
    !vehicale?.plateNumber ||
    !vehicale?.seats
  ) {
    throw new Error("All fields are required");
  }

  const captain = await captainModel.create({
    fullName: {
      firstName: fullName.firstName,
      lastName: fullName.lastName
    },
    email,
    password,
    vehicale: {
      color: vehicale.color,
      plateNumber: vehicale.plateNumber,
      seats: vehicale.seats
    },
    status: "inactive"
  });

  return captain;
};

module.exports = {
  createCaptain
};
