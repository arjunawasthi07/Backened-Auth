const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware')

const {createStudent,ReadStudent} = require('../controllers/studentController');

router.post("/students",createStudent);
router.get("/students",protect,ReadStudent);

module.exports = router;