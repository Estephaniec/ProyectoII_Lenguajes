const mongoose = require("mongoose");

const FlightSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
  },
  originCountry: {
    type: String,
    required: true,
  },
  originAirport: {
    type: String,
    required: true,
  },
  originTimezone: {
    type: String,
    required: true,
  },
  destinationCountry: {
    type: String,
    required: true,
  },
  destinationAirport: {
    type: String,
    required: true,
  },
  destinationTimezone: {
    type: String,
    required: true,
  },
  departureUTC: {
    type: Date,
    required: true,
  },
  arrivalUTC: {
    type: Date,
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Flight", FlightSchema);
