const express = require('express');
const router = express.Router();
const { saveScan, getScans, deleteScan, getScanStats } = require('../controllers/scanController');
const { protect } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');

router.use(protect); // All scan routes require auth

router.route('/')
  .get(getScans)
  .post(validate(schemas.scan), saveScan);

router.get('/stats', getScanStats);
router.delete('/:id', deleteScan);

module.exports = router;
