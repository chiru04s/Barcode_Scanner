const express = require('express');
const router = express.Router();
const { askAI, analyzeIngredients } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');

router.use(protect); // Require auth to prevent abuse

router.post('/ask', validate(schemas.aiAsk), askAI);
router.post('/analyze-ingredients', analyzeIngredients);

module.exports = router;
