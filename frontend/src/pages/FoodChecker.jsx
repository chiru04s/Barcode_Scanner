import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BarcodeScanner from '../components/BarcodeScanner';
import IngredientResults from '../components/IngredientResults';
import AIChat from '../components/AIChat';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function FoodChecker() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [barcode, setBarcode] = useState('');
  const [manualBarcode, setManualBarcode] = useState('');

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
        toast.error('Product not found in database');
        setProduct(null);
      }
    } catch {
      toast.error('Failed to fetch product info');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToHistory = async (prod, harmful, beneficial) => {
    try {
      await api.post('/scans', {
        barcode,
        name: prod.product_name || 'Unknown Food',
        brand: prod.brands || '',
        category: 'food',
        nutritionGrade: prod.nutrition_grades || '',
        ingredientsSummary: prod.ingredients_text?.substring(0, 500) || '',
        harmfulCount: harmful.length,
        beneficialCount: beneficial.length,
      });
      toast.success('Saved to scan history!');
    } catch {
      toast.error('Failed to save to history');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex flex-col">
      <Navbar variant="orange" />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-orange-700">🍽️ Food Checker</h1>
          <p className="text-gray-600 mt-2">Scan your food product barcode to analyze ingredients and allergens.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Scanner */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-lg font-bold text-gray-800 mb-4">📷 Barcode Scanner</h2>
              <BarcodeScanner onScan={fetchProduct} />

              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  placeholder="Or enter barcode manually..."
                  className="input-field flex-1"
                  onKeyDown={(e) => e.key === 'Enter' && fetchProduct(manualBarcode)}
                />
                <button
                  onClick={() => fetchProduct(manualBarcode)}
                  disabled={!manualBarcode.trim()}
                  className="btn-primary"
                >
                  Go
                </button>
              </div>
            </div>

            {loading && (
              <div className="card text-center py-8">
                <p className="text-gray-500 animate-pulse">🔍 Fetching product info...</p>
              </div>
            )}

            {product && !loading && (
              <IngredientResults product={product} onSaveToHistory={handleSaveToHistory} />
            )}
          </div>

          {/* Right: AI Chat */}
          <div>
            <AIChat
              placeholder="e.g., Does this product contain allergens? Is maltodextrin harmful?"
              context={product ? `Product: ${product.product_name}. Ingredients: ${product.ingredients_text?.substring(0, 500)}` : ''}
              systemHint="Food ingredient expert"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
