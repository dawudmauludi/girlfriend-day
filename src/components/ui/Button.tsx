import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "px-6 py-3 rounded-full font-bold text-lg shadow-sm transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-accent-1 hover:bg-accent-2 text-text-main hover:shadow-md",
    secondary: "bg-white/50 backdrop-blur-sm border border-white/60 hover:bg-white/80 text-text-main",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
