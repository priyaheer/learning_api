const express = require('express');
const {
  getAllEnrollments,
  getEnrollmentById,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
} = require('../controllers/enrollmentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllEnrollments);
router.get('/:id', getEnrollmentById);
router.post('/', authMiddleware, createEnrollment);
router.put('/:id', authMiddleware, updateEnrollment);
router.delete('/:id', authMiddleware, deleteEnrollment);

module.exports = router;
