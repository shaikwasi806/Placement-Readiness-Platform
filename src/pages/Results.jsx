import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import {
    Calendar,
    CheckCircle2,
    ChevronRight,
    ArrowLeft,
    Download,
    Share2,
    Sparkles,
    HelpCircle,
    Layers,
    Clipboard,
    FileText,
    TrendingUp,
    AlertCircle,
    Building2,
    Briefcase,
    Info
} from 'lucide-react';
import { getHistory } from '../lib/analysis';

const Results = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [confidenceMap, setConfidenceMap] = useState({});
    const [currentScore, setCurrentScore] = useState(0);

    useEffect(() => {
        const latest = localStorage.getItem('latest_analysis');
        if (latest) {
            try {
                const parsed = JSON.parse(latest);
                setData(parsed);

                // Use baseScore as the foundation
                const foundationScore = parsed.baseScore;

                // Initialize confidence map: use existing if available
                const initialMap = parsed.skillConfidenceMap || {};
                const allSkills = Object.values(parsed.extractedSkills || {}).flat();
                allSkills.forEach(skill => {
                    if (!initialMap[skill]) {
                        initialMap[skill] = 'practice';
                    }
                });
                setConfidenceMap(initialMap);

                // Initial score calculation
                calculateLiveScore(foundationScore, initialMap);
            } catch (e) {
                console.error("Failed to parse analysis data", e);
                navigate('/app/analyzer');
            }
        } else {
            navigate('/app/analyzer');
        }
    }, [navigate]);

    const calculateLiveScore = (baseScore, map) => {
        const skills = Object.entries(map);
        let adjustment = 0;
        skills.forEach(([_, status]) => {
            adjustment += status === 'know' ? 2 : -2;
        });
        const newScore = Math.max(0, Math.min(100, baseScore + adjustment));
        setCurrentScore(newScore);
        return newScore;
    };

    const toggleSkill = (skill) => {
        const newStatus = confidenceMap[skill] === 'know' ? 'practice' : 'know';
        const newMap = { ...confidenceMap, [skill]: newStatus };
        setConfidenceMap(newMap);

        const newScore = calculateLiveScore(data.baseScore, newMap);

        // Update the entry
        const updatedData = {
            ...data,
            skillConfidenceMap: newMap,
            finalScore: newScore,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem('latest_analysis', JSON.stringify(updatedData));
        setData(updatedData);

        // Update in history list
        const history = getHistory();
        const entryIndex = history.findIndex(h => h.id === data.id);
        if (entryIndex !== -1) {
            history[entryIndex] = updatedData;
            localStorage.setItem('placement_history', JSON.stringify(history));
        }
    };

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text);
        alert(`${type} copied to clipboard!`);
    };

    const downloadTxt = () => {
        let content = `PLACEMENT READINESS REPORT - ${data.company || 'General'} (${data.role || 'Fresher'})\n`;
        content += `Date: ${new Date(data.createdAt).toLocaleDateString()}\n`;
        content += `Last Updated: ${new Date(data.updatedAt).toLocaleDateString()}\n`;
        content += `Readiness Score: ${currentScore}/100\n\n`;

        if (data.companyIntel) {
            content += `--- COMPANY INTEL ---\n`;
            content += `Industry: ${data.companyIntel.industry}\n`;
            content += `Size: ${data.companyIntel.size}\n`;
            content += `Hiring Focus: ${data.companyIntel.focus}\n\n`;
        }

        content += `--- 7-DAY INTENSIVE PLAN ---\n`;
        data.plan7Days.forEach(d => {
            content += `${d.day} (${d.focus}):\n`;
            d.tasks.forEach(a => content += `- ${a}\n`);
            content += `\n`;
        });

        content += `--- PREPARATION CHECKLIST ---\n`;
        data.checklist.forEach(r => {
            content += `${r.roundTitle}:\n`;
            r.items.forEach(i => content += `[ ] ${i}\n`);
            content += `\n`;
        });

        content += `--- LIKELY INTERVIEW QUESTIONS ---\n`;
        data.questions.forEach((q, i) => {
            content += `${i + 1}. ${q}\n`;
        });

        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `Readiness_Report_${data.company || 'Job'}.txt`;
        document.body.appendChild(element);
        element.click();
    };

    const getWeakSkills = () => {
        if (!confidenceMap) return [];
        return Object.entries(confidenceMap)
            .filter(([_, status]) => status === 'practice')
            .map(([skill]) => skill)
            .slice(0, 3);
    };

    if (!data) return null;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col space-y-1">
                    <button
                        onClick={() => navigate('/app/analyzer')}
                        className="flex items-center text-sm font-bold text-primary hover:gap-1 transition-all mb-2"
                    >
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Analyzer
                    </button>
                    <h1 className="text-4xl font-black tracking-tight text-foreground flex items-center gap-3">
                        Readiness Report
                        <span className="text-sm font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {data.company || "General"} • {data.role || "Fresher"}
                        </span>
                    </h1>
                    <p className="text-muted-foreground text-lg flex items-center gap-2 italic">
                        Analyzed on {new Date(data.createdAt).toLocaleDateString()}
                        <span className="text-[10px] not-italic font-bold bg-muted px-2 py-0.5 rounded uppercase tracking-tighter border">Demo Mode: Heuristic Intel</span>
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="lg" className="border-primary/20 text-primary font-bold">
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                    <Button size="lg" className="font-bold shadow-lg shadow-primary/20">
                        <Share2 className="mr-2 h-4 w-4" /> Share Results
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 1. Readiness Score & Company Intel & Skills */}
                <div className="lg:col-span-1 space-y-8">
                    <Card className="bg-primary text-primary-foreground border-none shadow-2xl overflow-hidden relative group">
                        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg font-bold uppercase tracking-widest opacity-80">Readiness Score</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center text-center pb-8 pt-4">
                            <div className="text-7xl font-black mb-4 flex items-baseline">
                                {currentScore}
                                <span className="text-2xl font-medium opacity-60">/100</span>
                            </div>
                            <Progress value={currentScore} className="h-3 w-full bg-white/20" />
                            <p className="mt-6 text-sm font-medium opacity-90 leading-relaxed">
                                {currentScore > 75 ? "Excellent! You are well-prepared for this role." :
                                    currentScore > 50 ? "Good start. Focus on the 7-day plan to boost your confidence." :
                                        "Significant effort needed. Start with the core CS fundamentals."}
                            </p>
                        </CardContent>
                    </Card>

                    {data.company && (
                        <Card className="border-primary/10 shadow-lg border-l-4 border-l-primary overflow-hidden">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-xl font-bold flex items-center gap-2">
                                    <Building2 className="h-5 w-5 text-primary" />
                                    Company Intel
                                </CardTitle>
                                <CardDescription>Heuristics-based profile.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Industry</p>
                                        <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
                                            <Briefcase className="h-3.5 w-3.5 text-primary/60" />
                                            {data.companyIntel?.industry || "Technology"}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Est. Size</p>
                                        <p className="text-sm font-bold text-foreground">
                                            {data.companyIntel?.size || "Startup (<200)"}
                                        </p>
                                    </div>
                                </div>
                                <div className="pt-2 border-t border-primary/5">
                                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1.5">Typical Hiring Focus</p>
                                    <div className="p-3 rounded-lg bg-muted/30 text-xs font-medium text-foreground leading-relaxed border border-primary/5">
                                        {data.companyIntel?.focus || "Practical problem solving and tech stack depth."}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <Card className="border-primary/10 shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Layers className="h-5 w-5 text-primary" />
                                Extracted Skills
                            </CardTitle>
                            <CardDescription>Click tags to toggle your proficiency.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {Object.entries(data.extractedSkills || {}).map(([category, skills]) => (
                                skills.length > 0 && (
                                    <div key={category} className="space-y-2">
                                        <h4 className="text-xs font-black uppercase tracking-wider text-muted-foreground">{category}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {skills.map(skill => (
                                                <button
                                                    key={skill}
                                                    onClick={() => toggleSkill(skill)}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all duration-200 flex items-center gap-2 ${confidenceMap[skill] === 'know'
                                                        ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30'
                                                        : 'bg-amber-500/10 text-amber-600 border-amber-500/30'
                                                        }`}
                                                >
                                                    {skill}
                                                    {confidenceMap[skill] === 'know' ? (
                                                        <CheckCircle2 className="h-3 w-3" />
                                                    ) : (
                                                        <AlertCircle className="h-3 w-3" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* 2. Round Mapping & 7-Day Plan */}
                <div className="lg:col-span-2 space-y-8">
                    <Card className="border-primary/10 shadow-lg overflow-hidden bg-gradient-to-r from-background to-muted/10">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary" />
                                Expected Interview Sequence
                            </CardTitle>
                            <CardDescription>Estimated workflow based on role and company profile.</CardDescription>
                        </CardHeader>
                        <CardContent className="pb-8">
                            <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/20 before:to-transparent">
                                {data.roundMapping?.map((round, i) => (
                                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-primary-foreground shadow-xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-transform group-hover:scale-110 duration-300">
                                            <span className="text-xs font-black">{i + 1}</span>
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-primary/5 bg-background shadow-sm shadow-primary/5 group-hover:border-primary/20 transition-all duration-300">
                                            <div className="font-black text-primary text-sm uppercase mb-1">{round.roundTitle}</div>
                                            <div className="text-[10px] font-bold text-muted-foreground flex flex-wrap gap-1 mb-2 uppercase tracking-tighter">
                                                Focus: {round.focusAreas.join(" • ")}
                                            </div>
                                            <p className="text-xs text-muted-foreground italic leading-relaxed border-l-2 border-primary/10 pl-2">
                                                <Info className="h-3 w-3 inline mr-1 opacity-60" />
                                                <span className="font-bold text-foreground/70 not-italic">Strategic Context:</span> {round.whyItMatters}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-primary/10 shadow-lg overflow-hidden">
                        <CardHeader className="bg-muted/30 border-b border-primary/5 flex flex-row items-center justify-between">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-primary" />
                                Intensive 7-Day Plan
                            </CardTitle>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs font-bold gap-2"
                                onClick={() => copyToClipboard(
                                    data.plan7Days.map(d => `${d.day} (${d.focus}):\n${d.tasks.map(a => `- ${a}`).join('\n')}`).join('\n\n'),
                                    "Plan"
                                )}
                            >
                                <Clipboard className="h-3.5 w-3.5" /> Copy Plan
                            </Button>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border">
                                {data.plan7Days.map((day, i) => (
                                    <div key={i} className="flex flex-col md:flex-row gap-4 p-6 hover:bg-muted/10 transition-colors">
                                        <div className="md:w-32 flex-shrink-0">
                                            <span className="text-sm font-black text-primary bg-primary/10 px-3 py-1 rounded-full">{day.day}</span>
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <h4 className="font-bold text-lg">{day.focus}</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {day.tasks.map((task, j) => (
                                                    <div key={j} className="flex items-center text-sm text-muted-foreground italic">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40 mr-2" />
                                                        {task}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border-primary/10 shadow-lg">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-xl font-bold flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    Round Objectives
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 text-[10px] font-bold gap-1"
                                    onClick={() => copyToClipboard(
                                        data.checklist.map(r => `${r.roundTitle}:\n${r.items.map(i => `- ${i}`).join('\n')}`).join('\n\n'),
                                        "Checklist"
                                    )}
                                >
                                    <Clipboard className="h-3 w-3" /> Copy
                                </Button>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {data.checklist.map((round, i) => (
                                    <div key={i} className="space-y-3">
                                        <h4 className="text-sm font-black text-foreground border-l-4 border-primary pl-3 py-1 bg-primary/5">{round.roundTitle}</h4>
                                        <ul className="space-y-2 ml-4">
                                            {round.items.map((item, j) => (
                                                <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                                                    <div className="h-4 w-4 rounded border-2 border-primary/20 shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="border-primary/10 shadow-lg">
                            <CardHeader>
                                <div className="flex items-center justify-between mb-2">
                                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                                        <HelpCircle className="h-5 w-5 text-primary" />
                                        Expected Q's
                                    </CardTitle>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 text-[10px] font-bold gap-1"
                                        onClick={() => copyToClipboard(
                                            data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n'),
                                            "Questions"
                                        )}
                                    >
                                        <Clipboard className="h-3 w-3" /> Copy
                                    </Button>
                                </div>
                                <CardDescription>Key technical targets.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {data.questions.map((q, i) => (
                                    <div key={i} className="p-4 rounded-xl bg-muted/30 border border-primary/5 hover:border-primary/20 transition-all group">
                                        <p className="text-sm font-bold text-foreground leading-relaxed">
                                            <span className="text-primary mr-2">Q{i + 1}:</span>
                                            {q}
                                        </p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Export & Action Section */}
            <div className="flex flex-col md:flex-row gap-8 items-stretch pt-2 border-t mt-8">
                <Card className="flex-1 border-primary/10 shadow-lg bg-gradient-to-br from-primary/[0.03] to-transparent">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            Take Offline
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-4">
                        <Button onClick={downloadTxt} className="font-bold gap-2">
                            <Download className="h-4 w-4" /> Download Report (.txt)
                        </Button>
                    </CardContent>
                </Card>

                <Card className="flex-1 border-emerald-500/20 shadow-lg bg-emerald-500/[0.02]">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold flex items-center gap-2 text-emerald-600">
                            <TrendingUp className="h-5 w-5" />
                            What's Next?
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {getWeakSkills().length > 0 ? (
                            <>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Focus on these <span className="text-foreground font-bold">{getWeakSkills().length}+</span> skills today:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {getWeakSkills().map(skill => (
                                        <span key={skill} className="text-xs font-black uppercase text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                                <div className="pt-2">
                                    <Button
                                        onClick={() => document.querySelector('.lg\\:col-span-2')?.scrollIntoView({ behavior: 'smooth' })}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 font-bold"
                                    >
                                        Execute Day 1 Tasks
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="py-2 text-center space-y-3">
                                <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                                    <Sparkles className="h-5 w-5" />
                                </div>
                                <p className="font-bold text-emerald-700">Level: Battle Ready</p>
                                <p className="text-xs text-emerald-600/70">All key markers are clear.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Results;
