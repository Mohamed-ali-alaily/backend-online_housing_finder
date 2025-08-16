const express = require('express');
const { signup, login, getProfile } = require('../controllers/auth.controllers');
const authMiddleware = require('../middlewares/auth.middleware');
const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', authMiddleware, getProfile);

module.exports = router;
