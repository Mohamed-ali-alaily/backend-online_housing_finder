const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload.middleware');
const { createListing } = require('../controllers/listing.controller');

router.post('/', upload.single('image'), createListing);

module.exports = router;
