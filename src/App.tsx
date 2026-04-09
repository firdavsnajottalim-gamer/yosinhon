import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarShowroom from './components/CarShowroom';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Force dark mode for premium feel
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <CarShowroom />
        
        {/* Contact Section */}
        <section className="py-24 bg-card border-t border-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold tracking-tighter mb-6">READY TO EXPERIENCE EXCELLENCE?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg">
              Visit our showroom today and find the car of your dreams. Our experts are ready to assist you in every step of your journey.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <div className="bg-background p-6 rounded-2xl border border-border/40 text-left min-w-[250px]">
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Location</p>
                <p className="font-bold">123 Luxury Drive, Tashkent</p>
              </div>
              <div className="bg-background p-6 rounded-2xl border border-border/40 text-left min-w-[250px]">
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Contact</p>
                <p className="font-bold">+998 90 123 45 67</p>
              </div>
              <div className="bg-background p-6 rounded-2xl border border-border/40 text-left min-w-[250px]">
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Hours</p>
                <p className="font-bold">Mon - Sat: 9:00 - 20:00</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border/40 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter">AVTO<span className="text-primary">ELITE</span></span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 AvtoElite Premium Showroom. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
