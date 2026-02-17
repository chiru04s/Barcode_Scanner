import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BarcodeScanner from '../components/BarcodeScanner';
import IngredientResults from '../components/IngredientResults';
import AIChat from '../components/AIChat';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function SupplementChecker() {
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
        toast.success(`Found: ${data.product.product_name || 'Supplement'}`);
      } else {
        toast.error('Supplement not found in database');
        setProduct(null);
      }
    } catch {
      toast.error('Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToHistory = async (prod, harmful, beneficial) => {
    try {
      await api.post('/scans', {
        barcode,
        name: prod.product_name || 'Supplement',
        brand: prod.brands || '',
        category: 'supplement',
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex flex-col">
      <Navbar variant="orange" />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-emerald-700">💊 Supplement Checker</h1>
          <p className="text-gray-600 mt-2">Scan supplement packaging to verify ingredients and safety.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-lg font-bold text-gray-800 mb-4">📷 Scan Barcode</h2>
              <BarcodeScanner onScan={fetchProduct} />
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  placeholder="Or enter barcode manually..."
                  className="input-field flex-1"
                  onKeyDown={(e) => e.key === 'Enter' && fetchProduct(manualBarcode)}
                />
                <button onClick={() => fetchProduct(manualBarcode)} disabled={!manualBarcode} className="btn-primary">Go</button>
              </div>
            </div>

            {loading && (
              <div className="card text-center py-6">
                <p className="text-gray-500 animate-pulse">🔍 Loading supplement data...</p>
              </div>
            )}

            {product && !loading && (
              <IngredientResults product={product} onSaveToHistory={handleSaveToHistory} />
            )}
          </div>

          <div>
            <AIChat
              placeholder="e.g., Is magnesium stearate safe? What's the difference between whey and casein protein?"
              context={product ? `Supplement: ${product.product_name}. Ingredients: ${product.ingredients_text?.substring(0, 500)}` : ''}
              systemHint="Dietary supplement and sports nutrition expert"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
