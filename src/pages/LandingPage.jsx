import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900">
            {/* Hero Section */}
            <header className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="text-2xl font-bold text-indigo-600">PlacementPrep</div>
                    <nav>
                        <button
                            onClick={() => navigate('/app/dashboard')}
                            className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            Sign In
                        </button>
                    </nav>
                </div>
            </header>

            <main className="flex-grow">
                <section className="py-20 bg-gradient-to-b from-indigo-50 to-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                            Ace Your Placement
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            Practice, assess, and prepare for your dream job with our comprehensive readiness platform.
                        </p>
                        <button
                            onClick={() => navigate('/app/dashboard')}
                            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)] transition-colors shadow-sm"
                        >
                            Get Started
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </button>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Feature 1 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                    <Code className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Practice Problems</h3>
                                <p className="text-gray-600">Solve curated coding challenges to sharpen your logic.</p>
                            </div>

                            {/* Feature 2 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                    <Video className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Mock Interviews</h3>
                                <p className="text-gray-600">Practice with video simulations for real scenarios.</p>
                            </div>

                            {/* Feature 3 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                    <BarChart3 className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Track Progress</h3>
                                <p className="text-gray-600">Visualize your improvement over time with analytics.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-50 border-t border-gray-200 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
                    &copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
