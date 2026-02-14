import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
    Clock,
    ChevronRight,
    Search,
    Trash2,
    Target,
    Filter,
    AlertCircle
} from 'lucide-react';
import { getHistory } from '../lib/analysis';

const History = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    const handleView = (entry) => {
        localStorage.setItem('latest_analysis', JSON.stringify(entry));
        navigate('/app/results');
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        const newHistory = history.filter(item => item.id !== id);
        localStorage.setItem('placement_history', JSON.stringify(newHistory));
        setHistory(newHistory);
    };

    const filteredHistory = history.filter(item => {
        const company = item.company?.toLowerCase() || "";
        const role = item.role?.toLowerCase() || "";
        const term = searchTerm.toLowerCase();
        return company.includes(term) || role.includes(term);
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col space-y-2">
                <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                    Analysis History
                </h1>
                <p className="text-muted-foreground text-lg">
                    Revisit your previous job description analyses and plans.
                </p>
            </header>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card/50 p-4 rounded-2xl border border-primary/10 backdrop-blur-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by company or role..."
                        className="w-full pl-10 pr-4 h-12 bg-background/50 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline" className="border-primary/20 font-bold gap-2">
                    <Filter className="h-4 w-4" /> Filter
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {filteredHistory.length > 0 ? (
                    filteredHistory.map((item) => (
                        <Card
                            key={item.id}
                            className="group hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer overflow-hidden border-primary/10"
                            onClick={() => handleView(item)}
                        >
                            <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row md:items-center">
                                    <div className="p-6 flex-1 flex flex-col md:flex-row md:items-center gap-6">
                                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-xl shadow-inner border border-primary/10">
                                            {item.company ? item.company[0].toUpperCase() : 'G'}
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">
                                                {item.company || "General Analysis"}
                                            </h3>
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                                                    {item.role || "Fresher Role"}
                                                </p>
                                                {item.companyIntel && (
                                                    <span className="text-[10px] font-black bg-primary/5 text-primary px-2 py-0.5 rounded border border-primary/10">
                                                        {item.companyIntel.type === 'enterprise' ? 'Enterprise' : 'Startup'}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-6 py-4 md:py-0 border-t md:border-t-0 md:border-l border-primary/5 flex flex-wrap items-center gap-8 bg-muted/20 md:bg-transparent">
                                        <div className="flex flex-col text-center">
                                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Current Score</span>
                                            <span className="text-lg font-black text-primary">{item.finalScore ?? item.baseScore ?? item.readinessScore}%</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Date</span>
                                            <span className="text-sm font-bold text-muted-foreground">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={(e) => handleDelete(item.id, e)}
                                                className="p-2.5 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                            <button className="p-2.5 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 transition-all">
                                                <ChevronRight className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : searchTerm ? (
                    <Card className="border-dashed border-2 border-primary/20 bg-transparent py-20 text-center">
                        <CardContent className="space-y-4">
                            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
                                <AlertCircle className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold">No results for "{searchTerm}"</h3>
                            <Button onClick={() => setSearchTerm('')} variant="ghost" className="font-bold">Clear search</Button>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="border-dashed border-2 border-primary/20 bg-transparent py-20">
                        <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
                            <div className="h-20 w-20 rounded-full bg-primary/5 flex items-center justify-center text-primary/40">
                                <Clock className="h-10 w-10" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold">No history found</h3>
                                <p className="text-muted-foreground max-w-sm">One saved entry couldn't be loaded or you haven't analyzed yet. Create a new analysis.</p>
                            </div>
                            <Button
                                onClick={() => navigate('/app/analyzer')}
                                className="font-bold gap-2"
                            >
                                <Target className="h-5 w-5" /> Analyze Job Description
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default History;
