export const GOOD_INGREDIENTS = [
  'fiber','protein','vitamin','whole grain','probiotics','iron','calcium',
  'magnesium','zinc','omega-3','green tea extract','turmeric','ginger',
  'olive oil','avocado oil','niacinamide','stevia','monk fruit','chia seeds',
  'flax seeds','brown rice','oats','quinoa','natural flavor','spinach powder',
  'beetroot powder','coconut sugar','honey','whey protein','casein',
  'creatine monohydrate','beta-alanine','l-citrulline','l-arginine',
  'branched-chain amino acids','bcaa','eaa','electrolytes','vitamin d',
  'vitamin b12','glutamine','ashwagandha','rhodiola rosea','digestive enzymes',
  'mct oil','hyaluronic acid','aloe vera','shea butter','coconut oil',
  'jojoba oil','glycerin','ceramides','vitamin e','panthenol','green tea',
  'licorice root extract',
];

export const BAD_INGREDIENTS = [
  'high-fructose corn syrup','palm oil','aspartame','msg','sodium nitrate',
  'sodium nitrite','trans fat','hydrogenated oil','artificial flavor',
  'artificial color','red 40','yellow 5','blue 1','saccharin','sucralose',
  'bht','bha','propyl gallate','tbhq','maltodextrin','monosodium glutamate',
  'sodium benzoate','sulfite','glucose syrup','refined flour','refined sugar',
  'dextrose','caramel color','potassium sorbate','corn syrup solids',
  'proprietary blend','acesulfame potassium','1,3-dmaa','synephrine','lead',
  'mercury','silicon dioxide','titanium dioxide','magnesium stearate',
  'polysorbate 80','propylene glycol','paraben','sodium lauryl sulfate','sls',
  'sles','formaldehyde','phthalates','triclosan','oxybenzone','coal tar dyes',
  'mineral oil','petrolatum','synthetic fragrance','aluminum chlorohydrate',
];

export function analyzeIngredients(ingredientsText) {
  if (!ingredientsText) return { harmful: [], beneficial: [], raw: [] };
  const lower = ingredientsText.toLowerCase();

  const harmful = BAD_INGREDIENTS.filter((i) => lower.includes(i));
  const beneficial = GOOD_INGREDIENTS.filter((i) => lower.includes(i));

  return { harmful, beneficial };
}

export function getSafetyRating(harmful, beneficial) {
  if (harmful.length === 0 && beneficial.length > 0) return 'safe';
  if (harmful.length === 0) return 'neutral';
  if (harmful.length <= 2) return 'caution';
  return 'avoid';
}

export const RATING_CONFIG = {
  safe:    { label: 'Safe',    color: 'text-green-600',  bg: 'bg-green-100',  emoji: '✅' },
  neutral: { label: 'Neutral', color: 'text-blue-600',   bg: 'bg-blue-100',   emoji: '🔵' },
  caution: { label: 'Caution', color: 'text-yellow-600', bg: 'bg-yellow-100', emoji: '⚠️' },
  avoid:   { label: 'Avoid',   color: 'text-red-600',    bg: 'bg-red-100',    emoji: '🚫' },
};
