import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle2, Circle, AlertCircle, RefreshCw, Info } from 'lucide-react';

const TEST_ITEMS = [
    {
        id: 'val_req',
        label: 'JD required validation works',
        hint: 'Try clicking "Analyze" without pasting any text. The button should be disabled.'
    },
    {
        id: 'val_short',
        label: 'Short JD warning shows for <200 chars',
        hint: 'Paste a sentence like "I want a job." and see if the yellow warning appears.'
    },
    {
        id: 'skills_group',
        label: 'Skills extraction groups correctly',
        hint: 'Paste a JD with "React", "Java", and "SQL". They should appear in Web, Languages, and Data sections.'
    },
    {
        id: 'round_logic',
        label: 'Round mapping changes based on company + skills',
        hint: 'Compare "Amazon" (Enterprise) vs "MyStartup" results. Amazon should have more rounds.'
    },
    {
        id: 'score_det',
        label: 'Score calculation is deterministic',
        hint: 'Analyze the same JD twice. The starting base score should be the same.'
    },
    {
        id: 'score_live',
        label: 'Skill toggles update score live',
        hint: 'Click a skill tag in Results. The score at the top should change (+2 or -2).'
    },
    {
        id: 'persist_refresh',
        label: 'Changes persist after refresh',
        hint: 'Toggle a skill, refresh the page. The score and toggle state should remain.'
    },
    {
        id: 'history_sync',
        label: 'History saves and loads correctly',
        hint: 'Go to History page. Your analysis should be there with the correct score.'
    },
    {
        id: 'export_copy',
        label: 'Export buttons copy the correct content',
        hint: 'Click "Copy Plan" and paste it in Notepad. It should have the full day-by-day tasks.'
    },
    {
        id: 'console_clean',
        label: 'No console errors on core pages',
        hint: 'Open F12 DevTools. Navigate through the app and ensure no red errors appear.'
    }
];

const TestChecklist = () => {
    const [checklist, setChecklist] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            setChecklist(JSON.parse(saved));
        }
    }, []);

    const toggleItem = (id) => {
        const newChecklist = { ...checklist, [id]: !checklist[id] };
        setChecklist(newChecklist);
        localStorage.setItem('prp_test_checklist', JSON.stringify(newChecklist));
    };

    const resetChecklist = () => {
        setChecklist({});
        localStorage.removeItem('prp_test_checklist');
    };

    const passedCount = Object.values(checklist).filter(Boolean).length;
    const isAllPassed = passedCount === 10;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col space-y-2">
                <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                    QA Test Checklist
                </h1>
                <p className="text-muted-foreground text-lg">
                    Verify all platform features before shipping to production.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <Card className="border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
                        <CardHeader className="border-b border-primary/5 pb-4">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-xl font-bold">Manual Test Suite</CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={resetChecklist}
                                    className="text-muted-foreground hover:text-destructive gap-2 font-bold"
                                >
                                    <RefreshCw className="h-4 w-4" /> Reset Checklist
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-primary/5">
                                {TEST_ITEMS.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => toggleItem(item.id)}
                                        className="flex items-start gap-4 p-5 hover:bg-primary/5 cursor-pointer transition-colors group"
                                    >
                                        <div className="mt-1">
                                            {checklist[item.id] ? (
                                                <CheckCircle2 className="h-6 w-6 text-emerald-500 fill-emerald-500/10" />
                                            ) : (
                                                <Circle className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                            )}
                                        </div>
                                        <div className="space-y-1">
                                            <p className={`font-bold text-sm ${checklist[item.id] ? 'text-foreground line-through opacity-50' : 'text-foreground'}`}>
                                                {item.label}
                                            </p>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Info className="h-3 w-3" /> {item.hint}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className={`border-2 transition-all duration-500 ${isAllPassed ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-amber-500/50 bg-amber-500/10'}`}>
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center justify-between">
                                Readiness Status
                                <span className={`text-2xl font-black ${isAllPassed ? 'text-emerald-600' : 'text-amber-600'}`}>
                                    {passedCount}/10
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="h-4 w-full bg-background rounded-full overflow-hidden border">
                                <div
                                    className={`h-full transition-all duration-700 ${isAllPassed ? 'bg-emerald-500' : 'bg-amber-500'}`}
                                    style={{ width: `${(passedCount / 10) * 100}%` }}
                                />
                            </div>

                            {isAllPassed ? (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                                        <CheckCircle2 className="h-10 w-10 shrink-0" />
                                        <div>
                                            <p className="font-black">SYSTEM READY</p>
                                            <p className="text-xs font-medium">All validation tests passed. You can now ship.</p>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={() => window.location.href = '/prp/08-ship'}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 font-black"
                                    >
                                        Proceed to Shipping →
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-500/20">
                                    <AlertCircle className="h-10 w-10 shrink-0" />
                                    <div>
                                        <p className="font-black">INCOMPLETE</p>
                                        <p className="text-xs font-medium">Fix issues and complete all tests before shipping.</p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default TestChecklist;
