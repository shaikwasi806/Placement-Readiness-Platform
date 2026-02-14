import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import Practice from './pages/Practice';
import Assessments from './pages/Assessments';
import Resources from './pages/Resources';
import Profile from './pages/Profile';
import Analyzer from './pages/Analyzer';
import History from './pages/History';
import Results from './pages/Results';
import TestChecklist from './pages/TestChecklist';
import Ship from './pages/Ship';
import Proof from './pages/Proof';

function App() {
    return (
        <Router>
            <Routes>
                {/* Landing Page Route */}
                <Route path="/" element={<LandingPage />} />

                {/* Dashboard Routes with Layout */}
                <Route path="/app" element={<DashboardLayout />}>
                    <Route index element={<Navigate to="/app/dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardHome />} />
                    <Route path="analyzer" element={<Analyzer />} />
                    <Route path="history" element={<History />} />
                    <Route path="results" element={<Results />} />
                    <Route path="practice" element={<Practice />} />
                    <Route path="assessments" element={<Assessments />} />
                    <Route path="resources" element={<Resources />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                {/* PRP Internal Routes */}
                <Route path="/prp" element={<DashboardLayout />}>
                    <Route path="07-test" element={<TestChecklist />} />
                    <Route path="08-ship" element={<Ship />} />
                    <Route path="proof" element={<Proof />} />
                </Route>

                {/* Catch all - redirect to Landing */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
