import { motion } from 'motion/react';
import { Car, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -20, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-primary p-2 rounded-lg"
            >
              <Car className="w-6 h-6 text-primary-foreground" />
            </motion.div>
            <span className="text-2xl font-bold tracking-tighter">AVTO<span className="text-primary">ELITE</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Showroom</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
              Book a Visit
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border p-4 space-y-4"
        >
          <a href="#" className="block text-lg font-medium">Showroom</a>
          <a href="#" className="block text-lg font-medium">Services</a>
          <a href="#" className="block text-lg font-medium">About</a>
          <a href="#" className="block text-lg font-medium">Contact</a>
          <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold">
            Book a Visit
          </button>
        </motion.div>
      )}
    </nav>
  );
}
