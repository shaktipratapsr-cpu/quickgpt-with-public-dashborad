import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import App from './App';
import { useAppContext } from './context/AppContext';

const MainRouter = () => {
    const { user } = useAppContext();

    return (
        <Router>
            <Routes>
                {user ? (
                    <Route path="/*" element={<App />} />
                ) : (
                    <Route path="/*" element={<PublicLayout />} />
                )}
            </Routes>
        </Router>
    );
};

export default MainRouter;
