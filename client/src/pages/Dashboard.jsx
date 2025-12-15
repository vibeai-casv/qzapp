import React, { useEffect, useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import {
    Monitor, Users, ArrowRight, ArrowLeft, Play, Pause,
    CheckCircle, XCircle, Bell, Award, SkipForward, RefreshCw
} from 'lucide-react';

const Dashboard = () => {
    const { state, dispatch } = useQuiz();
    const [timerActive, setTimerActive] = useState(false);

    const currentQ = state.questions[state.currentQuestionIndex];

    // Timer logic
    useEffect(() => {
        let interval;
        if (timerActive && state.timer > 0) {
            interval = setInterval(() => {
                dispatch({ type: 'SET_STATE', payload: { timer: state.timer - 1 } });
            }, 1000);
        } else if (state.timer === 0) {
            setTimerActive(false);
        }
        return () => clearInterval(interval);
    }, [timerActive, state.timer, dispatch]);

    const handleNext = () => dispatch({ type: 'NEXT_QUESTION' });
    const handlePrev = () => dispatch({ type: 'PREV_QUESTION' });

    const toggleTimer = () => setTimerActive(!timerActive);

    const handleShowOptions = () => dispatch({ type: 'SHOW_OPTIONS' });
    const handleOpenBuzzer = () => dispatch({ type: 'OPEN_BUZZER' });
    const handleShowAnswer = () => dispatch({ type: 'SHOW_ANSWER' });

    const handleScore = (teamId, points) => {
        dispatch({ type: 'UPDATE_SCORE', payload: { teamId, points } });
    };

    const handleBuzzerReset = () => {
        dispatch({ type: 'RESET_BUZZER' });
    }

    return (
        <div className="drawer lg:drawer-open bg-base-200 min-h-screen text-base-content">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

            {/* Drawer Content (Main Panel) */}
            <div className="drawer-content flex flex-col items-center justify-start">
                {/* Top Navbar */}
                <div className="w-full navbar bg-base-100 shadow-sm px-6 sticky top-0 z-50 glass-effect">
                    <div className="flex-1">
                        <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost lg:hidden mr-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </label>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-qz-primary to-qz-accent bg-clip-text text-transparent">
                            QZMAN Control
                        </h1>
                    </div>
                    <div className="flex-none gap-4">
                        <div className="stats shadow bg-base-200 p-0 overflow-hidden hidden md:inline-flex">
                            <div className="stat py-1 px-4 place-items-center">
                                <div className="stat-title text-xs">Question</div>
                                <div className="stat-value text-lg">{state.currentQuestionIndex + 1}/{state.questions.length}</div>
                            </div>
                            <div className="stat py-1 px-4 place-items-center">
                                <div className="stat-title text-xs">Phase</div>
                                <div className="stat-value text-lg capitalize text-primary">{state.quizPhase}</div>
                            </div>
                        </div>
                        <div className={`btn btn-circle btn-lg ${state.timer < 10 ? 'btn-error animate-pulse' : 'btn-ghost'}`}>
                            <span className="countdown font-mono text-2xl">
                                <span style={{ "--value": state.timer }}></span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <main className="w-full max-w-7xl p-6 space-y-6">

                    {/* Top Row: Question Control & Team Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Left: Question Card & Controls */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Stepper */}
                            <ul className="steps w-full bg-base-100 p-4 rounded-xl shadow-sm">
                                <li className={`step ${['question', 'options', 'buzzer', 'answer'].includes(state.quizPhase) ? 'step-primary' : ''}`}>Read</li>
                                <li className={`step ${['options', 'buzzer', 'answer'].includes(state.quizPhase) ? 'step-primary' : ''}`}>Options</li>
                                <li className={`step ${['buzzer', 'answer'].includes(state.quizPhase) ? 'step-primary' : ''}`}>Buzzer</li>
                                <li className={`step ${['answer'].includes(state.quizPhase) ? 'step-primary' : ''}`}>Answer</li>
                            </ul>

                            {/* Question Display Card */}
                            <div className="card bg-base-100 shadow-xl overflow-hidden glass-card">
                                <div className="card-body">
                                    <div className="flex justify-between items-start">
                                        <span className={`badge ${currentQ.difficulty === 'hard' ? 'badge-error' : currentQ.difficulty === 'medium' ? 'badge-warning' : 'badge-success'}`}>
                                            {currentQ.difficulty.toUpperCase()}
                                        </span>
                                        <span className="text-sm opacity-50">{currentQ.category}</span>
                                    </div>

                                    <h2 className="text-2xl font-bold mt-2 min-h-[4rem]">
                                        {currentQ.question_text}
                                    </h2>

                                    {currentQ.imageUrl && (
                                        <div className="my-4 h-48 bg-base-200 rounded-lg flex items-center justify-center overflow-hidden">
                                            <img src={currentQ.imageUrl} alt="Question Visual" className="object-contain h-full" />
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                                        {('options' === state.quizPhase || 'buzzer' === state.quizPhase || 'answer' === state.quizPhase) && currentQ.options.map((opt, idx) => (
                                            <div key={idx} className={`p-3 rounded-lg border-2 transition-all 
                                        ${state.showingAnswer && opt === currentQ.correct_answer
                                                    ? 'bg-success/20 border-success text-success-content font-bold'
                                                    : 'bg-base-200 border-transparent'}`}>
                                                <span className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Main Actions */}
                                    <div className="card-actions justify-center mt-8 gap-4">
                                        <button className="btn btn-outline" onClick={handlePrev} disabled={state.currentQuestionIndex === 0}>
                                            <ArrowLeft size={16} /> Prev Check
                                        </button>

                                        {/* Phase Controls */}
                                        {state.quizPhase === 'question' && (
                                            <button className="btn btn-primary" onClick={handleShowOptions}>
                                                Show Options
                                            </button>
                                        )}
                                        {state.quizPhase === 'options' && (
                                            <button className="btn btn-warning" onClick={handleOpenBuzzer}>
                                                <Bell className="w-4 h-4 mr-2" /> Open Buzzer
                                            </button>
                                        )}
                                        {state.quizPhase === 'buzzer' && (
                                            <button className="btn btn-error" onClick={handleShowAnswer}>
                                                Reveal Answer
                                            </button>
                                        )}
                                        {state.showingAnswer && (
                                            <button className="btn btn-primary" onClick={handleNext}>
                                                Next Question <ArrowRight className="w-4 h-4 ml-2" />
                                            </button>
                                        )}

                                        <button className={`btn btn-circle ${timerActive ? 'btn-ghost text-error' : 'btn-secondary text-white'}`} onClick={toggleTimer}>
                                            {timerActive ? <Pause /> : <Play />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Buzzer Alert */}
                            {state.buzzerWinner && (
                                <div className="alert alert-warning shadow-lg animate-bounce-slow">
                                    <Bell className="w-6 h-6 animate-pulse" />
                                    <div>
                                        <h3 className="font-bold">BUZZER!</h3>
                                        <div className="text-sm">Team {state.buzzerWinner.name} pressed first!</div>
                                    </div>
                                    <div>
                                        <button className="btn btn-sm btn-ghost" onClick={handleBuzzerReset}>Reset</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right: Team Status Panel */}
                        <div className="space-y-4">
                            <div className="card bg-base-100 shadow-xl h-full glass-card">
                                <div className="card-body p-4">
                                    <h2 className="card-title text-sm uppercase tracking-wider opacity-70 mb-4">
                                        <Users className="w-4 h-4" /> Team Standings
                                    </h2>
                                    <div className="space-y-3 overflow-y-auto max-h-[60vh]">
                                        {state.teams.map((team) => (
                                            <div key={team.id} className={`p-3 rounded-xl transition-all border
                                        ${state.buzzerWinner?.id === team.id ? 'bg-warning/20 border-warning scale-105 shadow-md' : 'bg-base-200/50 border-transparent hover:bg-base-200'}`}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-2 h-2 rounded-full ${team.status === 'ready' ? 'bg-success' : 'bg-warning'}`}></div>
                                                        <span className="font-bold">{team.name}</span>
                                                    </div>
                                                    <span className="text-2xl font-black font-mono">{team.score}</span>
                                                </div>
                                                <div className="flex gap-1 justify-end">
                                                    <button className="btn btn-xs btn-ghost text-error hover:bg-error/10" onClick={() => handleScore(team.id, -10)}>-10</button>
                                                    <button className="btn btn-xs btn-ghost text-success hover:bg-success/10" onClick={() => handleScore(team.id, 10)}>+10</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="divider"></div>
                                    <div className="text-center text-xs opacity-50">
                                        Active Teams: {state.teams.length}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </main>
            </div>

            {/* Sidebar */}
            <div className="drawer-side z-50">
                <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
                <ul className="menu p-4 w-72 h-full bg-base-900 bg-gradient-to-b from-gray-900 to-black text-white">
                    <li className="mb-6 text-center">
                        <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-qz-primary to-qz-accent">
                            QZMAN
                        </div>
                    </li>
                    <li><a className="active bg-qz-primary/20 hover:bg-qz-primary/40"><Monitor className="w-4 h-4" /> Dashboard</a></li>
                    <li><a><Users className="w-4 h-4" /> Teams</a></li>
                    <li><a><Monitor className="w-4 h-4" /> Projector Settings</a></li>
                    <div className="divider border-white/10"></div>
                    <li><a>Settings</a></li>
                    <li><a className="text-error">Logout</a></li>
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;
