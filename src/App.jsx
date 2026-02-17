import { useState } from 'react';
import { Dashboard } from './pages/Dashboard';
// Diğer sayfaların oluştukça buraya import edeceğiz
// import { AddProduct } from './pages/AddProduct';
// import { ShoppingList } from './pages/ShoppingList';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 pb-20"> {/* pb-20 menüye yer açar */}
      
      {/* Sayfa İçeriği */}
      <main>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'add' && <div className="p-8 text-center">Ürün Ekleme Sayfası Yakında...</div>}
        {activeTab === 'list' && <div className="p-8 text-center">Alışveriş Listesi Yakında...</div>}
      </main>

      {/* Mobil Alt Menü (Navbar) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center shadow-lg z-50">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-slate-500'}`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-xs mt-1 font-medium">Dolabım</span>
        </button>

        <button 
          onClick={() => setActiveTab('add')}
          className="flex flex-col items-center -mt-8"
        >
          <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center shadow-blue-300 shadow-lg border-4 border-white">
            <span className="text-white text-2xl">+</span>
          </div>
          <span className="text-xs mt-1 font-medium text-slate-500">Ekle</span>
        </button>

        <button 
          onClick={() => setActiveTab('list')}
          className={`flex flex-col items-center ${activeTab === 'list' ? 'text-blue-600' : 'text-slate-500'}`}
        >
          <span className="text-xl">🛒</span>
          <span className="text-xs mt-1 font-medium">Market</span>
        </button>
      </nav>
    </div>
  );
}
