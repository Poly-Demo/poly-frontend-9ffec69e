import './styles.css';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { getAppTitle } from './lib/data-access-products';

const FALLBACK_TITLE = 'PolyShopping';

export function App() {
  const [title, setTitle] = useState(FALLBACK_TITLE);

  useEffect(() => {
    let cancelled = false;

    async function loadTitle() {
      try {
        const appTitle = await getAppTitle();
        if (!cancelled) {
          setTitle(appTitle);
          document.title = appTitle;
        }
      } catch {
        if (!cancelled) {
          document.title = FALLBACK_TITLE;
        }
      }
    }

    loadTitle();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar title={title} />
        <main className="grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
          </Routes>
        </main>
        <Footer title={title} />
      </div>
    </Router>
  );
}

export default App;
