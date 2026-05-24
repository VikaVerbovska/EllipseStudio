const router = require('express').Router();
const { getMyBookings, createBooking, deleteBooking } = require('../controllers/booking.controller');
const { protect } = require('../middleware/auth.middleware');
 
router.use(protect);
 
router.get('/', getMyBookings);
router.post('/:classId', createBooking);
router.delete('/:classId', deleteBooking);
 
module.exports = router;

console.log('Контролер завантажено:', getMyBookings);