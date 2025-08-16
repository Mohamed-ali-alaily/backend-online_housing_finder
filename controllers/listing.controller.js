const Listing = require('../models/Listing.model');

exports.createListing = async (req, res) => {
  try {
    const { title, description, location, price } = req.body;

    const newListing = new Listing({
      title,
      description,
      location,
      price,
      image: req.file ? req.file.filename : null
    });

    await newListing.save();
    res.status(201).json(newListing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
