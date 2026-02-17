const axios = require('axios');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const logger = require('../utils/logger');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'mistralai/mixtral-8x7b-instruct';

const SYSTEM_PROMPT = `You are PureView AI — an expert in food ingredients, dietary supplements, skincare/cosmetic ingredients, and product authenticity. 
Your role is to clearly explain whether substances are harmful, beneficial, or neutral.
Be concise, factual, and beginner-friendly. Use bullet points when listing multiple items.
Always recommend consulting a healthcare professional for medical decisions.`;

// @desc    Ask AI about an ingredient or product
// @route   POST /api/ai/ask
// @access  Private
exports.askAI = asyncHandler(async (req, res, next) => {
  const { question, context } = req.body;

  if (!process.env.OPENROUTER_API_KEY) {
    return next(new AppError('AI service is not configured', 503));
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
  ];

  // Add optional context (e.g., scanned product ingredients)
  if (context && context.trim()) {
    messages.push({
      role: 'user',
      content: `Product context: ${context}`,
    });
    messages.push({
      role: 'assistant',
      content: 'I have noted the product information. What would you like to know?',
    });
  }

  messages.push({ role: 'user', content: question });

  logger.info(`AI query from user ${req.user._id}: ${question.substring(0, 60)}...`);

  const response = await axios.post(
    OPENROUTER_URL,
    {
      model: MODEL,
      messages,
      max_tokens: 800,
      temperature: 0.4,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.CLIENT_URL || 'https://pureview.app',
        'X-Title': 'PureView',
      },
      timeout: 30000,
    }
  );

  const answer = response.data?.choices?.[0]?.message?.content?.trim();
  if (!answer) {
    return next(new AppError('AI returned no response', 502));
  }

  res.status(200).json({ success: true, answer });
});

// @desc    Analyze a list of ingredients
// @route   POST /api/ai/analyze-ingredients
// @access  Private
exports.analyzeIngredients = asyncHandler(async (req, res, next) => {
  const { ingredients, productType } = req.body;

  if (!ingredients) {
    return next(new AppError('Ingredients are required', 400));
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return next(new AppError('AI service is not configured', 503));
  }

  const prompt = `Analyze the following ${productType || 'product'} ingredients and provide:
1. A brief safety rating (Safe / Caution / Avoid)
2. List of any harmful ingredients found
3. List of beneficial ingredients found
4. One sentence recommendation

Ingredients: ${ingredients}

Respond in JSON format:
{
  "rating": "Safe|Caution|Avoid",
  "harmful": ["ingredient1", "ingredient2"],
  "beneficial": ["ingredient1", "ingredient2"],
  "recommendation": "..."
}`;

  const response = await axios.post(
    OPENROUTER_URL,
    {
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      max_tokens: 500,
      temperature: 0.2,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.CLIENT_URL || 'https://pureview.app',
        'X-Title': 'PureView',
      },
      timeout: 30000,
    }
  );

  const raw = response.data?.choices?.[0]?.message?.content?.trim();
  if (!raw) return next(new AppError('AI returned no response', 502));

  let analysis;
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : { raw };
  } catch {
    analysis = { raw };
  }

  res.status(200).json({ success: true, analysis });
});
