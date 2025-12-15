import React from 'react';
import { Navigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';

const ProtectedRoute = ({ children }) => {
    const { isQM } = useQuiz();

    if (!isQM) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
