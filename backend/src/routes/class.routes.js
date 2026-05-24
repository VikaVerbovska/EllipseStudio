const router = require('express').Router();
const { getAllClasses, getClassById } = require('../controllers/class.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', getAllClasses); 
router.get('/:id', protect, getClassById);

module.exports = router;