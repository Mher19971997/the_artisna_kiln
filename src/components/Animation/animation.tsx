import { motion } from "framer-motion";

interface FloatingLeafProps {
  className?: string;
  imgSrc: string;
  delay?: number; // Задержка, чтобы листья не двигались синхронно
}

const FloatingLeaf = ({ className = "", imgSrc, delay = 0 }: FloatingLeafProps) => {
  return (
    <motion.div
      className={className}
      initial={{ y: 0 }}
      animate={{ 
        y: [0, -15, 0],       // Движение вверх-вниз (парение)
        rotate: [0, 5, -5, 0]  // Легкое покачивание
      }}
      transition={{
        duration: 5,           // Медленное, расслабленное движение
        repeat: Infinity,
        delay: delay,          // Разная задержка для разных листьев
        ease: "easeInOut"
      }}
      style={{ transformOrigin: "top center" }}
    >
      <img src={imgSrc} alt="Floating Leaf" className="w-full h-auto" />
    </motion.div>
  );
};

export default FloatingLeaf;