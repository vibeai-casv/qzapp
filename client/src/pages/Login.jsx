import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { User, Lock, ArrowRight, Presentation } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { setIsQM } = useQuiz();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Verify credentials (mock)
        if (username === 'admin' && password === 'admin') {
            setIsQM(true);
            navigate('/dashboard');
        } else {
            alert('Invalid credentials (try admin/admin)');
        }
    };

    return (
        <div className="flex min-h-screen bg-base-100 font-sans">
            {/* Left Panel - Brand */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-qz-primary to-qz-secondary p-12 flex-col justify-between text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                            <span className="text-2xl font-bold">Q</span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-wide">QZMAN</h1>
                    </div>
                    <h2 className="text-5xl font-extrabold mb-6 leading-tight">
                        Professional <br /> Quiz Management
                    </h2>
                    <p className="text-indigo-100 text-lg max-w-md leading-relaxed">
                        The ultimate platform for hosting engaging live quizzes, tournaments, and educational assessments.
                    </p>
                </div>

                <div className="relative z-10 space-y-4 text-indigo-100/80">
                    <div className="flex items-center">
                        <Presentation className="w-5 h-5 mr-3" />
                        <span>Multiple Display Modes</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-5 h-5 mr-3 rounded-full border-2 border-current" />
                        <span>Real-time Sync</span>
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
                <div className="w-full max-w-md glass-card p-10 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl border-none">
                    <div className="lg:hidden flex justify-center mb-8">
                        <div className="w-12 h-12 bg-qz-primary rounded-xl flex items-center justify-center">
                            <span className="text-2xl font-bold text-white">Q</span>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h2>
                    <p className="text-gray-500 mb-8">Sign in to access the control panel</p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    className="input input-bordered w-full pl-10 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-qz-primary focus:border-qz-primary"
                                    placeholder="admin"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    className="input input-bordered w-full pl-10 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-qz-primary focus:border-qz-primary"
                                    placeholder="•••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full text-white text-lg normal-case bg-gradient-to-r from-qz-primary to-qz-secondary border-none hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                            Sign In <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-center text-sm text-gray-500 mb-4">Quick Access</p>
                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => navigate('/projector')} className="btn btn-outline btn-sm normal-case gap-2">
                                <Presentation className="w-4 h-4" /> Projector
                            </button>
                            <button className="btn btn-outline btn-sm normal-case gap-2" disabled>
                                Join Team
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
