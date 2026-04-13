import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import BuyerForm from './components/BuyerForm';
import SupplierForm from './components/SupplierForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-500 selection:text-blue-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <BuyerForm />
        <SupplierForm />
      </main>
      <Footer />
    </div>
  );
}
