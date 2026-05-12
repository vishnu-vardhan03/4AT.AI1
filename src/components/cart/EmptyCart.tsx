import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmptyCartProps {
  onContinueShopping: () => void;
}

export const EmptyCart = ({ onContinueShopping }: EmptyCartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-20"
    >
      <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
        <ShoppingCart className="size-12 text-muted-foreground" />
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-3">Your cart is empty</h3>
      <p className="text-muted-foreground mb-8">Add some products to get started</p>
      <Button onClick={onContinueShopping} size="lg">
        Continue Shopping
      </Button>
    </motion.div>
  );
};
