import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CARS, Car } from '../types';
import CarCard from './CarCard';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle2, Info, Calendar, DollarSign, Settings } from 'lucide-react';

export default function CarShowroom() {
  const [filter, setFilter] = useState<string>('All');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const filteredCars = filter === 'All' 
    ? CARS 
    : CARS.filter(car => car.category === filter);

  const categories = ['All', 'Luxury', 'Sport', 'SUV', 'Electric'];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter mb-4">OUR SHOWROOM</h2>
            <p className="text-muted-foreground max-w-md">
              Browse our exclusive collection of world-class vehicles. Each car is handpicked for its exceptional quality and performance.
            </p>
          </div>

          <Tabs defaultValue="All" className="w-full md:w-auto" onValueChange={setFilter}>
            <TabsList className="bg-card border border-border/40 p-1">
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} onClick={setSelectedCar} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Car Detail Dialog */}
      <Dialog open={!!selectedCar} onOpenChange={() => setSelectedCar(null)}>
        <DialogContent className="max-w-4xl bg-card border-border/40 p-0 overflow-hidden">
          {selectedCar && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-full">
                <img 
                  src={selectedCar.image} 
                  alt={selectedCar.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">{selectedCar.category}</Badge>
                </div>
              </div>
              <div className="p-8 flex flex-col">
                <DialogHeader className="mb-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{selectedCar.brand}</p>
                      <DialogTitle className="text-3xl font-bold tracking-tight">{selectedCar.name}</DialogTitle>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">${selectedCar.price.toLocaleString()}</p>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6 flex-grow">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background/50 p-4 rounded-xl border border-border/40 flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase">Year</p>
                        <p className="font-bold">{selectedCar.year}</p>
                      </div>
                    </div>
                    <div className="bg-background/50 p-4 rounded-xl border border-border/40 flex items-center gap-3">
                      <Settings className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase">Engine</p>
                        <p className="font-bold">{selectedCar.specs.engine}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Info className="w-4 h-4 text-primary" />
                      Description
                    </h4>
                    <DialogDescription className="text-muted-foreground leading-relaxed">
                      {selectedCar.description}
                    </DialogDescription>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-3">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {['Premium Sound', 'Adaptive Cruise', 'Leather Interior', 'Heated Seats'].map(f => (
                        <div key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex gap-4">
                  <Button className="flex-grow h-12 rounded-xl font-bold text-lg">
                    Book a Test Drive
                  </Button>
                  <Button variant="outline" className="h-12 w-12 rounded-xl p-0">
                    <DollarSign className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
