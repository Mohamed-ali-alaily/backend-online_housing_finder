const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  price: Number,
  image: String, 
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);
