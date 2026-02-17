import { analyzeIngredients, getSafetyRating, RATING_CONFIG } from '../utils/ingredients';

export default function IngredientResults({ product, onSaveToHistory }) {
  if (!product) return null;

  const { harmful, beneficial } = analyzeIngredients(product.ingredients_text || '');
  const rating = getSafetyRating(harmful, beneficial);
  const config = RATING_CONFIG[rating];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Product Info */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-3">📦 Product Details</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="text-gray-500">Name</span>
          <span className="font-medium">{product.product_name || 'Unknown'}</span>
          <span className="text-gray-500">Brand</span>
          <span className="font-medium">{product.brands || 'Unknown'}</span>
          <span className="text-gray-500">Nutrition Grade</span>
          <span className={`font-bold uppercase ${
            product.nutrition_grades === 'a' ? 'text-green-600' :
            product.nutrition_grades === 'b' ? 'text-lime-600' :
            product.nutrition_grades === 'c' ? 'text-yellow-600' :
            product.nutrition_grades === 'd' ? 'text-orange-600' : 'text-red-600'
          }`}>
            {product.nutrition_grades?.toUpperCase() || 'N/A'}
          </span>
        </div>
      </div>

      {/* Safety Rating */}
      <div className={`card ${config.bg} border-2 ${config.bg.replace('100','200')}`}>
        <div className="flex items-center gap-3">
          <span className="text-3xl">{config.emoji}</span>
          <div>
            <p className="text-sm text-gray-600">Overall Safety Rating</p>
            <p className={`text-xl font-bold ${config.color}`}>{config.label}</p>
          </div>
        </div>
      </div>

      {/* Harmful Ingredients */}
      {harmful.length > 0 && (
        <div className="card border border-red-100">
          <h4 className="font-semibold text-red-700 mb-2">❌ Harmful Ingredients ({harmful.length})</h4>
          <div className="flex flex-wrap gap-2">
            {harmful.map((i) => (
              <span key={i} className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                {i}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Beneficial Ingredients */}
      {beneficial.length > 0 && (
        <div className="card border border-green-100">
          <h4 className="font-semibold text-green-700 mb-2">✅ Beneficial Ingredients ({beneficial.length})</h4>
          <div className="flex flex-wrap gap-2">
            {beneficial.map((i) => (
              <span key={i} className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                {i}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Raw Ingredients */}
      {product.ingredients_text && (
        <details className="card cursor-pointer">
          <summary className="font-semibold text-gray-700">🧾 Full Ingredients List</summary>
          <p className="mt-2 text-sm text-gray-600 leading-relaxed">{product.ingredients_text}</p>
        </details>
      )}

      {/* Save to History */}
      {onSaveToHistory && (
        <button onClick={() => onSaveToHistory(product, harmful, beneficial)} className="btn-primary w-full">
          💾 Save to History
        </button>
      )}
    </div>
  );
}
