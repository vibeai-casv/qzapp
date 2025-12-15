import React, { useEffect, useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { motion, AnimatePresence } from 'framer-motion';

const Projector = () => {
    const { state } = useQuiz();
    const currentQ = state.questions[state.currentQuestionIndex];

    // Fullscreen support
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-8 flex flex-col items-center justify-center cursor-none overflow-hidden"
            onDoubleClick={toggleFullscreen}
        >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-qz-primary rounded-full blur-[150px]"></div>
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-qz-accent rounded-full blur-[150px]"></div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQ.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-6xl z-10"
                >
                    {/* Header / Meta */}
                    <div className="flex justify-between items-center mb-12 text-2xl font-light tracking-widest uppercase text-indigo-200/50">
                        <span>{currentQ.category}</span>
                        <span className="bg-white/10 px-6 py-2 rounded-full backdrop-blur-md">Round {currentQ.difficulty}</span>
                    </div>

                    {/* Question Text */}
                    <motion.h1
                        className="text-5xl md:text-7xl font-bold leading-tight mb-12 drop-shadow-2xl text-center"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                    >
                        {currentQ.question_text}
                    </motion.h1>

                    {/* Media */}
                    {currentQ.imageUrl && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mb-12 flex justify-center"
                        >
                            <img src={currentQ.imageUrl} alt="Visual" className="max-h-[40vh] rounded-3xl shadow-2xl border-4 border-white/10" />
                        </motion.div>
                    )}

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                        {(state.quizPhase === 'options' || state.quizPhase === 'buzzer' || state.quizPhase === 'answer') && currentQ.options.map((opt, idx) => {
                            const isCorrect = opt === currentQ.correct_answer;
                            const showResult = state.showingAnswer;

                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`
                                relative p-8 rounded-2xl text-3xl font-medium border-2 backdrop-blur-xl transition-all duration-500
                                ${showResult && isCorrect
                                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-green-400 text-white shadow-[0_0_50px_rgba(16,185,129,0.5)] scale-105'
                                            : 'bg-white/10 border-white/10 text-indigo-100'
                                        }
                                ${showResult && !isCorrect ? 'opacity-30' : ''}
                            `}
                                >
                                    <span className="opacity-50 mr-6 font-mono">{String.fromCharCode(65 + idx)}</span>
                                    {opt}
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Buzzer Overlay */}
                    {state.buzzerWinner && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                        >
                            <div className="bg-gradient-to-br from-qz-warning to-orange-600 p-16 rounded-3xl shadow-[0_0_100px_rgba(249,115,22,0.6)] text-center animate-pulse">
                                <div className="text-8xl mb-8">🔔</div>
                                <h2 className="text-6xl font-black text-white mb-2">BUZZER!</h2>
                                <p className="text-4xl text-orange-100">Team {state.buzzerWinner.name}</p>
                            </div>
                        </motion.div>
                    )}

                    {/* Timer Overlay */}
                    {state.timer < 30 && state.timer > 0 && (
                        <div className="fixed top-8 right-8 w-24 h-24 rounded-full border-4 border-white/20 flex items-center justify-center text-4xl font-mono glass-effect">
                            {state.timer}
                        </div>
                    )}

                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Projector;
