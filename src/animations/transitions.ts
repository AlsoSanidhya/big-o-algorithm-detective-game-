import { Variants } from 'framer-motion';

export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    }
  }
};

export const cardHoverVariants: Variants = {
  rest: { 
    y: 0, 
    scale: 1,
    boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
    transition: { duration: 0.25, ease: "easeOut" }
  },
  hover: { 
    y: -4, 
    scale: 1.015,
    boxShadow: '0 10px 30px -5px rgba(0, 240, 255, 0.15)',
    transition: { duration: 0.25, ease: "easeOut" }
  },
  tap: {
    scale: 0.985,
    transition: { duration: 0.1 }
  }
};

export const primaryButtonVariants: Variants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.025,
    boxShadow: '0 0 25px rgba(0, 240, 255, 0.45)',
    transition: { duration: 0.2 }
  },
  tap: { 
    scale: 0.97,
    transition: { duration: 0.1 }
  }
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2 }
  }
};
