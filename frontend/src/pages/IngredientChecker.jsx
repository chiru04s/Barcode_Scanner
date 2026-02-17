import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BarcodeScanner from '../components/BarcodeScanner';
import IngredientResults from '../components/IngredientResults';
import AIChat from '../components/AIChat';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function IngredientChecker() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [barcode, setBarcode] = useState('');
  const [manualBarcode, setManualBarcode] = useState('');
  const [manualIngredients, setManualIngredients] = useState('');

  const fetchProduct = async (code) => {
    setLoading(true);
    setBarcode(code);
    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json`);
      const data = await res.json();
      if (data.status === 1) {
        setProduct(data.product);
        toast.success(`Found: ${data.product.product_name || 'Product'}`);
      } else {
        toast.error('Product not found');
        setProduct(null);
      }
    } catch {
      toast.error('Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  const analyzeManual = () => {
    if (!manualIngredients.trim()) {
      toast.error('Please enter ingredients');
      return;
    }
    setProduct({
      product_name: 'Manual Entry',
      brands: '',
      ingredients_text: manualIngredients,
      nutrition_grades: '',
    });
    setBarcode('manual');
  };

  const handleSaveToHistory = async (prod, harmful, beneficial) => {
    try {
      await api.post('/scans', {
        barcode: barcode || 'manual',
        name: prod.product_name || 'Cosmetic/Ingredient Check',
        brand: prod.brands || '',
        category: 'cosmetic',
        ingredientsSummary: prod.ingredients_text?.substring(0, 500) || '',
        harmfulCount: harmful.length,
        beneficialCount: beneficial.length,
      });
      toast.success('Saved to history!');
    } catch {
      toast.error('Failed to save');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 flex flex-col">
      <Navbar variant="orange" />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-purple-700">🧴 Ingredient Checker</h1>
          <p className="text-gray-600 mt-2">Scan or enter cosmetic/skincare ingredients to detect harmful chemicals.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Barcode Scanner */}
            <div className="card">
              <h2 className="text-lg font-bold text-gray-800 mb-4">📷 Scan Product Barcode</h2>
              <BarcodeScanner onScan={fetchProduct} />
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  placeholder="Or enter barcode..."
                  className="input-field flex-1"
                  onKeyDown={(e) => e.key === 'Enter' && fetchProduct(manualBarcode)}
                />
                <button onClick={() => fetchProduct(manualBarcode)} disabled={!manualBarcode} className="btn-primary">Go</button>
              </div>
            </div>

            {/* Manual Ingredient Entry */}
            <div className="card">
              <h2 className="text-lg font-bold text-gray-800 mb-3">✏️ Paste Ingredients Manually</h2>
              <textarea
                value={manualIngredients}
                onChange={(e) => setManualIngredients(e.target.value)}
                rows={4}
                placeholder="Paste ingredients from a product label here..."
                className="input-field resize-none"
              />
              <button onClick={analyzeManual} className="btn-primary w-full mt-3">
                🔍 Analyze Ingredients
              </button>
            </div>

            {loading && (
              <div className="card text-center py-6">
                <p className="text-gray-500 animate-pulse">🔍 Loading product...</p>
              </div>
            )}

            {product && !loading && (
              <IngredientResults product={product} onSaveToHistory={handleSaveToHistory} />
            )}
          </div>

          {/* Right Column: AI */}
          <div>
            <AIChat
              placeholder="e.g., Is paraben harmful in moisturizers? What is sodium lauryl sulfate?"
              context={product ? `Product ingredients: ${product.ingredients_text?.substring(0, 500)}` : ''}
              systemHint="Cosmetic and skincare ingredient expert"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
