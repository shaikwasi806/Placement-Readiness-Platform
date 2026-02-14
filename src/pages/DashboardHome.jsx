import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    ResponsiveContainer
} from 'recharts';
import {
    Calendar,
    Clock,
    ChevronRight,
    Target,
    BookOpen
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';

const CircularProgress = ({ value, size = 200, strokeWidth = 14 }) => {
    const [progress, setProgress] = useState(0);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    useEffect(() => {
        const timer = setTimeout(() => setProgress(value), 200);
        return () => clearTimeout(timer);
    }, [value]);

    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="transform -rotate-90 transition-all duration-500 ease-in-out"
            >
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" />
                        <stop offset="100%" stopColor="hsl(var(--primary) / 0.8)" />
                    </linearGradient>
                </defs>
                {/* Background Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    className="text-muted/15"
                />
                {/* Progress Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="url(#progressGradient)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{ filter: 'drop-shadow(0 0 4px hsl(var(--primary) / 0.3))' }}
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center inset-0">
                <span className="text-5xl font-extrabold tracking-tighter text-primary">
                    {progress}
                    <span className="text-xl font-normal text-muted-foreground">/100</span>
                </span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mt-2">
                    Readiness Score
                </span>
            </div>
        </div>
    );
};

const DashboardHome = () => {
    const navigate = useNavigate();
    // Mock Data for Radar Chart - Exact values from requirements
    const skillData = [
        { subject: 'DSA', A: 75, fullMark: 100 },
        { subject: 'System Design', A: 60, fullMark: 100 },
        { subject: 'Communication', A: 80, fullMark: 100 },
        { subject: 'Resume', A: 85, fullMark: 100 },
        { subject: 'Aptitude', A: 70, fullMark: 100 },
    ];

    const upcomingAssessments = [
        { title: "DSA Mock Test", time: "Tomorrow, 10:00 AM", type: "Test" },
        { title: "System Design Review", time: "Wed, 2:00 PM", type: "Review" },
        { title: "HR Interview Prep", time: "Friday, 11:00 AM", type: "Interview" }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 p-1">
            <header className="flex flex-col space-y-1">
                <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                    Dashboard
                </h1>
                <p className="text-muted-foreground text-lg">Your gateway to placement success.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 1. Overall Readiness */}
                <Card className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-card to-primary/5 border-primary/10 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl text-primary" />
                    <CardHeader className="pb-6 w-full text-center">
                        <CardTitle className="text-2xl font-bold">Overall Readiness</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center space-y-6 w-full">
                        <CircularProgress value={72} />
                        <div className="bg-primary/10 px-4 py-2 rounded-full">
                            <p className="text-sm font-medium text-primary">
                                Level up: Improve System Design to reach 80%
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Skill Breakdown */}
                <Card className="flex flex-col border-primary/5 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold">Skill Breakdown</CardTitle>
                        <CardDescription>Visualizing your current readiness across domains.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 min-h-[350px] pt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillData}>
                                <PolarGrid stroke="hsl(var(--muted-foreground))" strokeOpacity={0.1} />
                                <PolarAngleAxis
                                    dataKey="subject"
                                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13, fontWeight: 500 }}
                                />
                                <Radar
                                    name="Skills"
                                    dataKey="A"
                                    stroke="hsl(var(--primary))"
                                    fill="hsl(var(--primary))"
                                    fillOpacity={0.4}
                                    strokeWidth={3}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* 3. Continue Practice */}
                <Card className="hover:shadow-md transition-shadow duration-300 border-primary/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <div className="space-y-1">
                            <CardTitle className="text-xl font-bold">Continue Practice</CardTitle>
                            <CardDescription>Pick up where you left off.</CardDescription>
                        </div>
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-2">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-xl text-foreground">Dynamic Programming</span>
                                <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">3/10</span>
                            </div>
                            <Progress value={30} className="h-3" />
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                            <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
                            Next: "Matrix Chain Multiplication"
                        </div>
                        <Button
                            className="w-full h-11 text-base font-semibold group"
                            onClick={() => navigate('/app/analyzer')}
                        >
                            Analyze Job Description
                            <Target className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                        </Button>
                    </CardContent>
                </Card>

                {/* 4. Weekly Goals */}
                <Card className="hover:shadow-md transition-shadow duration-300 border-primary/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <div className="space-y-1">
                            <CardTitle className="text-xl font-bold">Weekly Goals</CardTitle>
                            <CardDescription>Stay consistent with your targets.</CardDescription>
                        </div>
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Target className="h-5 w-5 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-8 pt-2">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold">Problems Solved: 12/20 this week</span>
                                <span className="text-sm font-bold text-primary">60%</span>
                            </div>
                            <Progress value={60} className="h-3 shadow-inner" />
                        </div>

                        <div className="flex justify-between items-center bg-muted/30 p-4 rounded-xl">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                                const isFilled = [0, 1, 2, 4].includes(i); // Mock activity
                                return (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <div
                                            className={`h-9 w-9 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all duration-500
                                                ${isFilled
                                                    ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-110'
                                                    : 'bg-background text-muted-foreground border-border'
                                                }`}
                                        >
                                            {day[0]}
                                        </div>
                                        <span className="text-[10px] font-medium text-muted-foreground">{day}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* 5. Upcoming Assessments */}
                <Card className="md:col-span-2 border-primary/5 shadow-sm bg-gradient-to-r from-card to-primary/[0.02]">
                    <CardHeader className="pb-6">
                        <CardTitle className="text-2xl font-bold">Upcoming Assessments</CardTitle>
                        <CardDescription>Don't miss these important mock tests and reviews.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 md:grid-cols-3">
                            {upcomingAssessments.map((item, index) => (
                                <div
                                    key={index}
                                    className="group flex flex-col p-5 border rounded-2xl bg-card hover:bg-primary/[0.03] hover:border-primary/20 transition-all duration-300 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <Calendar className="h-12 w-12 text-primary" />
                                    </div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shadow-sm">
                                            <Calendar className="h-5 w-5 text-primary" />
                                        </div>
                                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary">
                                            {item.type}
                                        </span>
                                    </div>
                                    <h4 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                                    <div className="flex items-center text-sm font-medium text-muted-foreground gap-2 mt-auto">
                                        <Clock className="h-4 w-4 text-primary" />
                                        {item.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DashboardHome;

