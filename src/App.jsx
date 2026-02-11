import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';

// Verified working GIPHY URLs
const GIF_SEQUENCE = [
    "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
    "https://media.giphy.com/media/3oEjHV0z8S7WM4MwnK/giphy.gif",
    "https://media.giphy.com/media/14urMYvFxIKEms/giphy.gif",
    "https://media.giphy.com/media/OPU6wzx8JrHna/giphy.gif",
    "https://media.giphy.com/media/tZCkL6BsL2AAo/giphy.gif",
    "https://media.giphy.com/media/l4pTdcifPZLpDjL1e/giphy.gif",
];

const YES_GIF = "https://media.giphy.com/media/26FLdmIp6wJr91JAI/giphy.gif";

const NO_TEXTS = [
    "No",
    "Are you sure? 🤔",
    "Really sure?? 😟",
    "Think again! 💭",
    "Last chance! ⏳",
    "Surely not?? 🥺",
    "You might regret this! 😢",
    "Give it another thought! 💝",
    "Are you certain? 😰",
    "This could be a mistake! 💔",
    "Have a heart! 🫀",
    "Don't be so cold! 🥶",
    "Change of heart? 🔄",
    "Reconsider?? 🙏",
    "Final answer? 😤",
    "You're breaking my heart 💔",
    "I'm gonna cry... 😭",
    "Plsss Baby 🥺🥺🥺"
];

export default function App() {
    const [yesPressed, setYesPressed] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const [noPos, setNoPos] = useState({ x: 0, y: 0 });
    const [shake, setShake] = useState(false);
    const wrapperRef = useRef(null);

    // Pre-generate hearts
    const hearts = useMemo(() =>
        [...Array(20)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 20,
            size: Math.random() * 18 + 12,
            duration: Math.random() * 10 + 12,
            emoji: ['❤️', '💕', '💖', '💗', '💘', '💝', '🌹', '✨'][Math.floor(Math.random() * 8)]
        })), []);

    const getNoText = () => NO_TEXTS[Math.min(noCount, NO_TEXTS.length - 1)];
    const getCurrentGif = () => GIF_SEQUENCE[Math.min(noCount, GIF_SEQUENCE.length - 1)];

    const moveNoButton = () => {
        // Move within a small box relative to wrapper so it never leaves viewport
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 100;
        setNoPos({ x, y });
        setNoCount(prev => prev + 1);
        setShake(true);
        setTimeout(() => setShake(false), 400);
    };

    const handleYesClick = () => {
        setYesPressed(true);
        // Epic confetti 🎉
        const duration = 5000;
        const end = Date.now() + duration;
        const heart = confetti.shapeFromPath({
            path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        });
        const interval = setInterval(() => {
            if (Date.now() > end) return clearInterval(interval);
            confetti({
                particleCount: 30,
                startVelocity: 25,
                spread: 360,
                origin: { x: Math.random(), y: Math.random() * 0.5 },
                colors: ['#ff69b4', '#ff1493', '#ff6b81', '#e84393', '#fd79a8', '#ff4757'],
                shapes: [heart, 'circle'],
                ticks: 80,
                gravity: 0.7,
                scalar: 1.2,
                zIndex: 1000,
            });
        }, 200);
    };

    // Preload GIFs
    useEffect(() => {
        [...GIF_SEQUENCE, YES_GIF].forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }, []);

    // Yes button grows but capped sensibly
    const yesScale = 1 + Math.min(noCount * 0.12, 1.2);

    return (
        <div className={`page ${shake ? 'shake' : ''}`}>
            {/* Floating Hearts Background */}
            <div className="hearts-bg">
                {hearts.map(h => (
                    <span
                        key={h.id}
                        className="floating-heart"
                        style={{
                            left: `${h.left}%`,
                            animationDelay: `${h.delay}s`,
                            fontSize: `${h.size}px`,
                            animationDuration: `${h.duration}s`,
                        }}
                    >{h.emoji}</span>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {yesPressed ? (
                    <motion.div
                        key="yes"
                        className="card"
                        initial={{ scale: 0, rotate: -5 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <motion.div
                            className="gif-box glow"
                            animate={{ scale: [1, 1.04, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <img src={YES_GIF} alt="Happy bears in love" />
                        </motion.div>
                        <motion.h1
                            className="heading"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            Yayyy!!! 🎉❤️
                        </motion.h1>
                        <motion.p
                            className="sub"
                            initial={{ y: 15, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            I knew you'd say YES! 💖
                        </motion.p>
                        <motion.p
                            className="love"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.3, 1] }}
                            transition={{ delay: 0.9, duration: 0.5 }}
                        >
                            I love you, Sona! 🌹💕
                        </motion.p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="ask"
                        className="card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {/* GIF changes with each No click */}
                        <motion.div
                            className="gif-box"
                            key={`gif-${noCount}`}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            <img src={getCurrentGif()} alt="Cute bear" />
                        </motion.div>

                        <motion.h1
                            className="heading"
                            animate={{
                                scale: noCount > 4 ? [1, 1.04, 1] : 1,
                                color: noCount > 6 ? '#e74c3c' : '#c2185b',
                            }}
                            transition={{ repeat: noCount > 4 ? Infinity : 0, duration: 1.2 }}
                        >
                            Will you be my Valentine? ❤️
                        </motion.h1>

                        {noCount > 0 && (
                            <motion.p
                                className="heartbreak"
                                key={`hb-${noCount}`}
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                            >
                                {'💔'.repeat(Math.min(noCount, 8))}
                            </motion.p>
                        )}

                        {/* Buttons Area */}
                        <div className="btn-area" ref={wrapperRef}>
                            <motion.button
                                className="btn-yes"
                                onClick={handleYesClick}
                                animate={{
                                    scale: [yesScale, yesScale * 1.06, yesScale],
                                }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                whileTap={{ scale: yesScale * 0.9 }}
                            >
                                Yes 💖
                            </motion.button>

                            <motion.button
                                className="btn-no"
                                animate={{
                                    x: noPos.x,
                                    y: noPos.y,
                                }}
                                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                                onHoverStart={moveNoButton}
                                onClick={moveNoButton}
                                whileTap={{ scale: 0.85 }}
                            >
                                {getNoText()}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
