import { motion } from 'motion/react';
import { Car as CarType } from '../types';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter } from './ui/card';
import { ArrowUpRight, Gauge, Zap, Timer } from 'lucide-react';

interface CarCardProps {
  car: CarType;
  onClick: (car: CarType) => void;
  key?: string;
}

export default function CarCard({ car, onClick }: CarCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden bg-card/50 border-border/40 backdrop-blur-sm group cursor-pointer" onClick={() => onClick(car)}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-md">
              {car.category}
            </Badge>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-6">
            <span className="text-white font-bold">View Details</span>
            <div className="bg-primary p-2 rounded-full">
              <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">{car.brand}</p>
              <h3 className="text-xl font-bold tracking-tight">{car.name}</h3>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">Price</p>
              <p className="text-xl font-bold text-primary">${car.price.toLocaleString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/40">
            <div className="flex flex-col items-center gap-1">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">{car.specs.power}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Timer className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">{car.specs.acceleration}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Gauge className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">{car.specs.topSpeed}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
