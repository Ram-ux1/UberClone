const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

dotenv.config();

const captainSchema = new mongoose.Schema({
  fullName: {
    firstName: {
      type: String,
      required: true,
      minLength: [3, 'First name must be at least 3 characters long']
    },
    lastName: {
      type: String,
      required: true,
    }
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  password: {
    type: String,
    required: true,
    minLength: [6, 'Password must be at least 6 characters long'],
    select: false
  },
  socketId: {
    type: String,
  },

  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'inactive'
  },

  vehicale: {
    color: {
      type: String,
      required: [true, 'Vehicle color is required']
    },
    plateNumber: {
      type: String,
      required: [true, 'Vehicle plate number is required']
    },
    seats: {
      type: Number,
      required: [true, 'Vehicle seats are required'],
      min: [1, 'Seats must be at least 1']
    },
  },
  location: {
    latitude: {
      type: Number,
    },
    longitude: {
      type: Number,
    },
  }

})

captainSchema.methods.generateAuthToken = function () {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
  return token;
}

 captainSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);

 }

 captainSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
 }

 captainSchema.set('toJSON', {
   transform: (document, returnedObject) => {
     delete returnedObject.password;
     return returnedObject;
   }
 });

 const Captain = mongoose.model("Captain", captainSchema);

 module.exports = Captain;  