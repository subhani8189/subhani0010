import React from 'react';
import { Menu, X, Search, ChevronDown, ExternalLink, Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewsSection from './components/NewsSection';
import QuickLinks from './components/QuickLinks';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsSection />
          </div>
          <div>
            <QuickLinks />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;