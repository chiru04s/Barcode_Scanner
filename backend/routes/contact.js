const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contactController');
const { validate, schemas } = require('../middleware/validate');

router.post('/', validate(schemas.contact), submitContact);

module.exports = router;
