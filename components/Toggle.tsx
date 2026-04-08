import React, { memo } from 'react';
import { motion } from 'framer-motion';

interface ToggleProps {
  enabled: boolean;
  onToggle: () => void;
  activeColor?: string;
}

const Toggle: React.FC<ToggleProps> = memo(({ enabled, onToggle, activeColor = 'bg-indigo-600' }) => {
  return (
    <button 
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`w-12 h-6 rounded-full transition-colors duration-200 relative shrink-0 ${enabled ? activeColor : 'bg-gray-200'}`}
      aria-pressed={enabled}
    >
      <motion.div 
        initial={false}
        animate={{ x: enabled ? 26 : 2 }}
        transition={{ 
          type: 'spring', 
          stiffness: 700, 
          damping: 35,
          duration: 0.2
        }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm pointer-events-none"
      />
    </button>
  );
});

Toggle.displayName = 'Toggle';

export default Toggle;
