'use client';
import { motion } from "framer-motion";

interface AnimationProps {
    rotationRange: [number, number, number];
    duration?: number;
    className?: string;
    imgSrc: string;
}

const Animation = ({ rotationRange, duration = 3, className = "", imgSrc }: AnimationProps) => {
    return (
        <motion.div
            animate={{ rotate: [0, rotationRange[0], rotationRange[1], 0] }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            style={{ transformOrigin: "bottom center" }}
            className={className}
        >
            <img src={imgSrc} alt="Leaf" className="w-full h-auto" />
        </motion.div>
    );
};

export default Animation;
