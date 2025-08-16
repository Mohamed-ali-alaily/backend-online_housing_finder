const express = require('express');
const router = express.Router();
const housingCtrl = require('../controllers/housing.controllers');

router.post('/', housingCtrl.createPost);
router.get('/', housingCtrl.getAllPosts);
router.get('/:id', housingCtrl.getPostById);
router.put('/:id', housingCtrl.updatePost);
router.patch('/:id', housingCtrl.updatePost);
router.delete('/:id', housingCtrl.deletePost);

module.exports = router;
