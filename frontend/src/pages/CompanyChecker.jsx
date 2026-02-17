import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AIChat from '../components/AIChat';

export default function CompanyChecker() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-violet-700">🏷️ Company Label Checker</h1>
          <p className="text-gray-600 mt-2">Ask our AI about any brand, certification, or product authenticity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Info Panel */}
          <div className="space-y-5">
            {[
              {
                icon: '🔍',
                title: 'Verify Authenticity',
                desc: 'Ask whether a company or product is certified, legitimate, or has known controversies.',
              },
              {
                icon: '📋',
                title: 'Check Certifications',
                desc: 'Inquire about ISO, FDA, CE, USDA Organic, Cruelty-Free, Halal, Kosher certifications.',
              },
              {
                icon: '⚠️',
                title: 'Known Issues',
                desc: 'Find out if a brand has any recalls, lawsuits, or safety warnings.',
              },
              {
                icon: '🌍',
                title: 'Country of Origin',
                desc: 'Ask about where products are manufactured and their supply chain transparency.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card flex gap-4">
                <span className="text-2xl">{icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* AI Chat */}
          <div>
            <AIChat
              placeholder="e.g., Is L'Oreal cruelty-free? Is this supplement brand FDA approved? Is XYZ company legitimate?"
              systemHint="Company authenticity and product certification expert"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
