import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Code2, FileCheck, BookOpen, User, Bell, Target, CheckCircle2, Rocket, ShieldCheck } from 'lucide-react';

const DashboardLayout = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-primary/10 text-primary border-r-4 border-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground';
    };

    const navItems = [
        { name: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
        { name: 'Analyzer', path: '/app/analyzer', icon: Target },
        { name: 'History', path: '/app/history', icon: BookOpen },
        { name: 'Practice', path: '/app/practice', icon: Code2 },
        { name: 'Assessments', path: '/app/assessments', icon: FileCheck },
        { name: 'Resources', path: '/app/resources', icon: BookOpen },
        { name: 'Profile', path: '/app/profile', icon: User },
        { name: 'QA Test', path: '/prp/07-test', icon: CheckCircle2 },
        { name: 'Ship Build', path: '/prp/08-ship', icon: Rocket },
        { name: 'Proof of Work', path: '/prp/proof', icon: ShieldCheck },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col md:flex-row text-foreground">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 bg-card border-r border-border flex-shrink-0 z-20 shadow-sm">
                <div className="h-16 flex items-center px-6 border-b border-border">
                    <span className="text-xl font-black tracking-tighter text-primary">PlacementPrep</span>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-200 ${isActive(item.path)}`}
                        >
                            <item.icon className="h-5 w-5 mr-3" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="bg-card border-b border-border h-16 flex items-center justify-between px-6 lg:px-10 z-10 shadow-sm">
                    <h1 className="text-lg font-bold text-foreground/80">Placement Readiness Platform</h1>

                    <div className="flex items-center space-x-6">
                        <button className="p-2 text-muted-foreground hover:text-primary transition-colors relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
                        </button>
                        <div className="flex items-center space-x-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-foreground">Student User</p>
                                <p className="text-xs text-muted-foreground font-medium">student@example.com</p>
                            </div>
                            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black border-2 border-primary/20 shadow-inner">
                                SU
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-background/50 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
