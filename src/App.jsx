import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';

// Verified working GIPHY URLs (all tested with HTTP 200)
const GIF_SEQUENCE = [
    "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",           // Cute bear waving
    "https://media.giphy.com/media/3oEjHV0z8S7WM4MwnK/giphy.gif",      // Surprised/shocked
    "https://media.giphy.com/media/14urMYvFxIKEms/giphy.gif",           // Sad puppy eyes
    "https://media.giphy.com/media/OPU6wzx8JrHna/giphy.gif",            // Pleading
    "https://media.giphy.com/media/tZCkL6BsL2AAo/giphy.gif",            // Crying
    "https://media.giphy.com/media/l4pTdcifPZLpDjL1e/giphy.gif",        // Heartbroken
];

const YES_GIF = "https://media.giphy.com/media/26FLdmIp6wJr91JAI/giphy.gif"; // Celebration/love

const NO_TEXTS = [
    "No",
    "Are you sure? 🤔",
    "Really sure?? 😟",
    "Think again! 💭",
    "Last chance! ⏳",
    "Surely not?? 🥺",
    "You might regret this! 😢",
    "Give it another thought! 💝",
    "Are you absolutely certain? 😰",
    "This could be a mistake! 💔",
    "Have a heart! 🫀",
    "Don't be so cold! 🥶",
    "Change of heart? 🔄",
    "Wouldn't you reconsider? 🙏",
    "Is that your final answer? 😤",
    "You're breaking my heart 💔😭",
    "I'm gonna cry... 😭😭",
    "Plsss Baby 🥺🥺🥺"
];

export default function App() {
    const [yesPressed, setYesPressed] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [shake, setShake] = useState(false);

    // Pre-generate heart positions so they don't change on re-render
    const hearts = useMemo(() =>
        [...Array(25)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 20,
            size: Math.random() * 24 + 14,
            duration: Math.random() * 10 + 10,
            emoji: ['❤️', '💕', '💖', '💗', '💘', '💝', '🌹', '✨'][Math.floor(Math.random() * 8)]
        })), []);

    // Pre-generate sparkles
    const sparkles = useMemo(() =>
        [...Array(15)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            top: Math.random() * 100,
            delay: Math.random() * 5,
            size: Math.random() * 6 + 2,
        })), []);

    const getNoText = () => NO_TEXTS[Math.min(noCount, NO_TEXTS.length - 1)];
    const getCurrentGif = () => GIF_SEQUENCE[Math.min(noCount, GIF_SEQUENCE.length - 1)];

    const moveButton = () => {
        // Keep button within visible viewport on mobile
        const isMobile = window.innerWidth < 600;
        const maxX = isMobile ? window.innerWidth * 0.25 : Math.min(window.innerWidth * 0.3, 200);
        const maxY = isMobile ? window.innerHeight * 0.12 : Math.min(window.innerHeight * 0.15, 120);
        const x = (Math.random() - 0.5) * 2 * maxX;
        const y = (Math.random() - 0.5) * 2 * maxY;
        setPosition({ x, y });
        setNoCount(prev => prev + 1);

        // Shake the screen briefly
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const handleYesClick = () => {
        setYesPressed(true);

        // Grand confetti celebration 🎉
        const duration = 5000;
        const animationEnd = Date.now() + duration;

        // Heart-shaped confetti
        const heart = confetti.shapeFromPath({
            path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        });

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);

            const particleCount = 40 * (timeLeft / duration);

            confetti({
                particleCount: Math.floor(particleCount),
                startVelocity: 30,
                spread: 360,
                origin: { x: Math.random(), y: Math.random() * 0.4 },
                colors: ['#ff69b4', '#ff1493', '#ff6b81', '#e84393', '#fd79a8', '#fab1a0', '#ff4757'],
                shapes: [heart, 'circle'],
                ticks: 80,
                gravity: 0.8,
                scalar: 1.2,
                drift: 0,
                zIndex: 1000,
            });
        }, 200);
    };

    // Preload all GIFs on mount
    useEffect(() => {
        [...GIF_SEQUENCE, YES_GIF].forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }, []);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 600;
    const yesButtonSize = isMobile ? Math.min(noCount * 3 + 14, 32) : Math.min(noCount * 5 + 16, 50);
    const yesButtonPadding = isMobile ? Math.min(noCount * 2 + 10, 24) : Math.min(noCount * 3 + 16, 40);

    return (
        <div className={`container ${shake ? 'shake' : ''}`}>
            {/* Floating Hearts */}
            <div className="hearts-container">
                {hearts.map(h => (
                    <div
                        key={h.id}
                        className="heart"
                        style={{
                            left: `${h.left}%`,
                            animationDelay: `${h.delay}s`,
                            fontSize: `${h.size}px`,
                            animationDuration: `${h.duration}s`
                        }}
                    >
                        {h.emoji}
                    </div>
                ))}
            </div>

            {/* Sparkles */}
            <div className="sparkles-container">
                {sparkles.map(s => (
                    <div
                        key={s.id}
                        className="sparkle"
                        style={{
                            left: `${s.left}%`,
                            top: `${s.top}%`,
                            animationDelay: `${s.delay}s`,
                            width: `${s.size}px`,
                            height: `${s.size}px`,
                        }}
                    />
                ))}
            </div>

            <AnimatePresence mode="wait">
                {yesPressed ? (
                    <motion.div
                        key="yes-screen"
                        className="card"
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <motion.div
                            className="img-container glow"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <img src={YES_GIF} alt="Happy Bears in Love" />
                        </motion.div>
                        <motion.h1
                            className="title-yes"
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            Yayyy!!! 🎉❤️
                        </motion.h1>
                        <motion.p
                            className="subtitle"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            I knew you'd say YES! 💖
                        </motion.p>
                        <motion.p
                            className="love-text"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.2, 1] }}
                            transition={{ delay: 1, duration: 0.5 }}
                        >
                            I love you, Sona! 🌹�
                        </motion.p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="ask-screen"
                        className="card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <motion.div
                            className="img-container"
                            key={noCount}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            <img
                                src={getCurrentGif()}
                                alt="Cute bear"
                            />
                        </motion.div>

                        <motion.h1
                            className="title"
                            animate={{
                                scale: noCount > 3 ? [1, 1.05, 1] : 1,
                                color: noCount > 5 ? '#e74c3c' : '#ff4d6d'
                            }}
                            transition={{ repeat: noCount > 3 ? Infinity : 0, duration: 1 }}
                        >
                            Will you be my Valentine? ❤️
                        </motion.h1>

                        {noCount > 0 && (
                            <motion.p
                                className="desperation-meter"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                {'💔'.repeat(Math.min(noCount, 10))}
                            </motion.p>
                        )}

                        <div className="buttons-wrapper">
                            <div className="buttons">
                                <motion.button
                                    className="yes-btn"
                                    style={{
                                        fontSize: `${yesButtonSize}px`,
                                        padding: `${yesButtonPadding}px`,
                                    }}
                                    onClick={handleYesClick}
                                    whileHover={{ scale: 1.15 }}
                                    whileTap={{ scale: 0.95 }}
                                    animate={{
                                        boxShadow: [
                                            '0 0 20px rgba(46, 204, 113, 0.4)',
                                            '0 0 40px rgba(46, 204, 113, 0.8)',
                                            '0 0 20px rgba(46, 204, 113, 0.4)',
                                        ]
                                    }}
                                    transition={{ boxShadow: { repeat: Infinity, duration: 1.5 } }}
                                >
                                    Yes 💖
                                </motion.button>
                            </div>

                            <motion.button
                                className="no-btn"
                                animate={{ x: position.x, y: position.y }}
                                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                onHoverStart={moveButton}
                                onClick={moveButton}
                                whileTap={{ scale: 0.9 }}
                                style={{
                                    fontSize: `${Math.max(14 - noCount * 0.5, 10)}px`,
                                    opacity: Math.max(1 - noCount * 0.05, 0.4),
                                }}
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
