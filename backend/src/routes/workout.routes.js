    const router = require('express').Router();
    const { getWorkouts, createWorkout, deleteWorkout, getStats } = require('../controllers/workout.controller');
    const { protect } = require('../middleware/auth.middleware');
    
    router.use(protect);
    
    router.get('/stats', getStats);
    router.get('/', getWorkouts);
    router.post('/', createWorkout);
    router.delete('/:id', deleteWorkout);
    
    module.exports = router;