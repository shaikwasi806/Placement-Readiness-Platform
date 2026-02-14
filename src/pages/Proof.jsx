import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
    CheckCircle2,
    Circle,
    Link as LinkIcon,
    Github,
    Globe,
    Copy,
    Rocket,
    ShieldCheck,
    AlertCircle,
    Check
} from 'lucide-react';

const STEPS = [
    { id: 1, name: 'Landing Page UI' },
    { id: 2, name: 'Dashboard Layout' },
    { id: 3, name: 'JD Analyzer Module' },
    { id: 4, name: 'Skill Extraction Engine' },
    { id: 5, name: 'Round Mapping Logic' },
    { id: 6, name: 'History Persistence' },
    { id: 7, name: 'Results Export Module' },
    { id: 8, name: 'QA Test Checklist' }
];

const Proof = () => {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [checklistStatus, setChecklistStatus] = useState(0);
    const [historyCount, setHistoryCount] = useState(0);

    useEffect(() => {
        // Hydrate data from localStorage
        const savedLinks = localStorage.getItem('prp_final_submission');
        if (savedLinks) {
            setLinks(JSON.parse(savedLinks));
        }

        const savedChecklist = localStorage.getItem('prp_test_checklist');
        if (savedChecklist) {
            const checklist = JSON.parse(savedChecklist);
            const passed = Object.values(checklist).filter(Boolean).length;
            setChecklistStatus(passed);
        }

        const history = JSON.parse(localStorage.getItem('placement_history') || '[]');
        setHistoryCount(history.length);
    }, []);

    const handleLinkChange = (key, value) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        localStorage.setItem('prp_final_submission', JSON.stringify(newLinks));
    };

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    const allStepsCompleted = historyCount > 0 && checklistStatus === 10;
    const allLinksProvided = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);
    const isShipped = allStepsCompleted && allLinksProvided && checklistStatus === 10;

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text);
        alert("Final submission copied to clipboard!");
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header className="flex flex-col space-y-2">
                <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                        Proof of Work
                    </h1>
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border transition-all duration-500 ${isShipped ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}`}>
                        {isShipped ? 'Shipped ✓' : 'In Progress •'}
                    </span>
                </div>
                <p className="text-muted-foreground text-lg">
                    Final submission manifest and project verification.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Step Completion Overview */}
                    <Card className="border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden">
                        <CardHeader className="bg-primary/5 pb-6">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-primary" />
                                Step Completion Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                            {STEPS.map((step) => {
                                const isDone = (step.id <= 6 && historyCount > 0) || (step.id === 7 && historyCount > 0) || (step.id === 8 && checklistStatus === 10);
                                return (
                                    <div key={step.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${isDone ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-muted/30 border-border opacity-70'}`}>
                                        <div className="flex items-center gap-3">
                                            {isDone ? (
                                                <div className="h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center">
                                                    <Check className="h-3.5 w-3.5 text-white" />
                                                </div>
                                            ) : (
                                                <div className="h-6 w-6 rounded-full border-2 border-dashed border-muted-foreground/30" />
                                            )}
                                            <span className="text-sm font-bold">{step.name}</span>
                                        </div>
                                        <span className={`text-[10px] font-black uppercase tracking-tight px-2 py-0.5 rounded ${isDone ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                                            {isDone ? 'Completed' : 'Pending'}
                                        </span>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>

                    {/* Artifact Inputs */}
                    <Card className="border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <LinkIcon className="h-5 w-5 text-primary" />
                                Artifact Links
                            </CardTitle>
                            <CardDescription>Required for final shipment and status verification.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-black uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        Lovable Project Link
                                        {!isValidUrl(links.lovable) && links.lovable.length > 0 && <span className="text-destructive lowercase italic font-normal tracking-normal capitalize">Invalid URL</span>}
                                    </label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="https://lovable.dev/projects/..."
                                            className="pl-10 h-12 bg-background/50 border-primary/20 focus:border-primary"
                                            value={links.lovable}
                                            onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        GitHub Repository Link
                                        {!isValidUrl(links.github) && links.github.length > 0 && <span className="text-destructive lowercase italic font-normal tracking-normal capitalize">Invalid URL</span>}
                                    </label>
                                    <div className="relative">
                                        <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="https://github.com/user/repo"
                                            className="pl-10 h-12 bg-background/50 border-primary/20 focus:border-primary"
                                            value={links.github}
                                            onChange={(e) => handleLinkChange('github', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        Deployed URL
                                        {!isValidUrl(links.deployed) && links.deployed.length > 0 && <span className="text-destructive lowercase italic font-normal tracking-normal capitalize">Invalid URL</span>}
                                    </label>
                                    <div className="relative">
                                        <Rocket className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="https://your-app.vercel.app"
                                            className="pl-10 h-12 bg-background/50 border-primary/20 focus:border-primary"
                                            value={links.deployed}
                                            onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    {/* Final Submission Card */}
                    <Card className={`border-2 transition-all duration-700 shadow-2xl ${isShipped ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-primary/5'}`}>
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Copy className="h-5 w-5 text-primary" />
                                Final Submission
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {!isShipped && (
                                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                                    <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                                        <AlertCircle className="h-4 w-4" /> Requirements Missing
                                    </div>
                                    <ul className="space-y-1">
                                        <li className={`text-xs flex items-center gap-2 ${checklistStatus === 10 ? 'text-emerald-600 line-through' : 'text-amber-800/70'}`}>
                                            <div className={`h-1.5 w-1.5 rounded-full ${checklistStatus === 10 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                            10/10 QA Checklist Items
                                        </li>
                                        <li className={`text-xs flex items-center gap-2 ${allLinksProvided ? 'text-emerald-600 line-through' : 'text-amber-800/70'}`}>
                                            <div className={`h-1.5 w-1.5 rounded-full ${allLinksProvided ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                            3/3 valid artifact URLs
                                        </li>
                                    </ul>
                                </div>
                            )}

                            <Button
                                className={`w-full h-12 font-black transition-all ${isShipped ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}
                                disabled={!isShipped}
                                onClick={copyFinalSubmission}
                            >
                                <Copy className="h-4 w-4 mr-2" /> Copy Final Submission
                            </Button>

                            {isShipped && (
                                <div className="space-y-4 pt-4 animate-in zoom-in-95 duration-500">
                                    <div className="text-center p-6 border-2 border-emerald-500/20 rounded-2xl bg-white/50 relative">
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest">Shipped</div>
                                        <p className="text-emerald-800 font-bold mb-3 italic">"You built a real product. Not a tutorial. Not a clone. A structured tool that solves a real problem."</p>
                                        <p className="text-emerald-900 font-black text-lg">This is your proof of work.</p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-primary/5 bg-gradient-to-br from-primary/5 to-transparent">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg font-bold">Submission Rules</CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs text-muted-foreground space-y-3 leading-relaxed">
                            <p>• The submission status only updates once all 8 engineering steps are validated as completed.</p>
                            <p>• All 10 QA checklist markers must be checked on the Test page.</p>
                            <p>• All 3 repository and deployment links must be functional URLs.</p>
                            <p>• Once enabled, the Copy button provides a formatted manifest for your portfolio/assignment.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Proof;
