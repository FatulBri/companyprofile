import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);
    const [isHovering, setIsHovering] = useState(false);

    const springConfig = { damping: 25, stiffness: 200 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleHoverStart = () => setIsHovering(true);
        const handleHoverEnd = () => setIsHovering(false);

        window.addEventListener('mousemove', handleMouseMove);

        // Attach to interactive elements
        const targets = document.querySelectorAll('button, a, .group, input, textarea');
        targets.forEach(target => {
            target.addEventListener('mouseenter', handleHoverStart);
            target.addEventListener('mouseleave', handleHoverEnd);
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            targets.forEach(target => {
                target.removeEventListener('mouseenter', handleHoverStart);
                target.removeEventListener('mouseleave', handleHoverEnd);
            });
        };
    }, [mouseX, mouseY]);

    return (
        <>
            <style>
                {`
          @media (pointer: fine) {
            body {
              cursor: none !important;
            }
            button, a, .cursor-pointer {
              cursor: none !important;
            }
          }
        `}
            </style>

            {/* Main Cursor Ring */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-blue-500/50 pointer-events-none z-[9999] hidden lg:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHovering ? 2.5 : 1,
                    backgroundColor: isHovering ? 'rgba(37, 99, 235, 0.1)' : 'transparent', // blue-600 with opacity
                    backdropFilter: isHovering ? 'blur(4px)' : 'none',
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 250 }}
            />

            {/* Center Dot */}
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-500 pointer-events-none z-[9999] hidden lg:block"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />
        </>
    );
};

export default CustomCursor;
