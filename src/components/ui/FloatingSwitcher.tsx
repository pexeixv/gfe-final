import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

export function FloatingSwitcher() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center bg-white/10 backdrop-blur-md rounded-full p-1.5 border border-white/20 shadow-2xl"
    >
      <NavLink
        to="/v1"
        className={({ isActive }) => 
          `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`
        }
      >
        V1
      </NavLink>
      <NavLink
        to="/v2"
        className={({ isActive }) => 
          `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`
        }
      >
        V2
      </NavLink>
      <NavLink
        to="/v3"
        className={({ isActive }) => 
          `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`
        }
      >
        V3
      </NavLink>
    </motion.div>
  );
}
