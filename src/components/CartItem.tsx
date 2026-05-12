import { Minus, Plus, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface CartItemProps {
  id: number;
  image: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export const CartItem = ({
  id,
  image,
  name,
  description,
  price,
  quantity,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) => {
  const subtotal = price * quantity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-lg border border-border p-4 md:p-6 flex flex-col md:flex-row gap-4 hover:shadow-md transition-shadow"
    >
      <img
        src={image}
        alt={name}
        className="w-full md:w-24 h-24 object-cover rounded-lg"
      />
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{description}</p>
          <p className="text-lg font-bold text-primary">${price.toFixed(2)}</p>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3 bg-muted rounded-lg p-1">
            <button
              onClick={() => onUpdateQuantity(id, Math.max(1, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-background transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(id, quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-background transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-foreground">
              ${subtotal.toFixed(2)}
            </span>
            <button
              onClick={() => onRemove(id)}
              className="text-destructive hover:text-destructive/80 transition-colors"
              aria-label="Remove item"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
