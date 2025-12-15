import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import questionsData from '../data/questions.json';

const QuizContext = createContext();

const initialState = {
    questions: questionsData,
    currentQuestionIndex: 0,
    teams: [
        { id: 1, name: 'Team Alpha', score: 0, status: 'ready' },
        { id: 2, name: 'Team Beta', score: 0, status: 'ready' },
        { id: 3, name: 'Team Gamma', score: 0, status: 'ready' },
        { id: 4, name: 'Team Delta', score: 0, status: 'ready' }
    ],
    quizPhase: 'idle', // idle, question, options, buzzer, answer
    timer: 30,
    buzzerWinner: null,
    showingAnswer: false,
};

const quizReducer = (state, action) => {
    switch (action.type) {
        case 'SET_STATE':
            return { ...state, ...action.payload };
        case 'NEXT_QUESTION':
            return {
                ...state,
                currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, state.questions.length - 1),
                quizPhase: 'question',
                buzzerWinner: null,
                showingAnswer: false,
                timer: 30
            };
        case 'PREV_QUESTION':
            return {
                ...state,
                currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
                quizPhase: 'question',
                buzzerWinner: null,
                showingAnswer: false
            };
        case 'SHOW_OPTIONS':
            return { ...state, quizPhase: 'options' };
        case 'OPEN_BUZZER':
            return { ...state, quizPhase: 'buzzer' };
        case 'CLOSE_BUZZER':
            return { ...state, quizPhase: 'question' }; // Or some other phase
        case 'SHOW_ANSWER':
            return { ...state, quizPhase: 'answer', showingAnswer: true };
        case 'UPDATE_SCORE':
            return {
                ...state,
                teams: state.teams.map(team =>
                    team.id === action.payload.teamId
                        ? { ...team, score: team.score + action.payload.points }
                        : team
                )
            };
        case 'RESET_BUZZER':
            return { ...state, buzzerWinner: null };
        case 'SET_BUZZER_WINNER':
            return { ...state, buzzerWinner: action.payload, quizPhase: 'answer_pending' };
        case 'RESET_GAME':
            return initialState;
        default:
            return state;
    }
};

export const QuizProvider = ({ children }) => {
    // Use a reducer for complex state
    const [state, dispatch] = useReducer(quizReducer, initialState);
    const [isQM, setIsQM] = useState(false); // Quiz Master flag

    // Channel for syncing
    const [channel] = useState(new BroadcastChannel('qz_channel'));

    useEffect(() => {
        // If not QM, listen for messages
        if (!isQM) {
            channel.onmessage = (event) => {
                if (event.data.type === 'SYNC_STATE') {
                    dispatch({ type: 'SET_STATE', payload: event.data.payload });
                }
            };
        }
    }, [isQM, channel]);

    // If QM, broadcast state changes
    useEffect(() => {
        if (isQM) {
            channel.postMessage({ type: 'SYNC_STATE', payload: state });
        }
    }, [state, isQM, channel]);

    const value = {
        state,
        dispatch,
        isQM,
        setIsQM
    };

    return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export const useQuiz = () => {
    return useContext(QuizContext);
};
