const router = require('express').Router();
const { getProgress, addProgress, deleteProgress } = require('../controllers/progress.controller');
const { protect } = require('../middleware/auth.middleware');
 
router.use(protect);
 
router.get('/', getProgress);
router.post('/', addProgress);
router.delete('/:id', deleteProgress);
 
module.exports = router;