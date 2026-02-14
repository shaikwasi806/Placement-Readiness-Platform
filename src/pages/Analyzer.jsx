import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Target, Sparkles, Loader2, AlertTriangle } from 'lucide-react';
import {
    extractSkills,
    calculateBaseScore,
    generatePlan7Days,
    generateChecklist,
    generateQuestions,
    saveToHistory,
    getCompanyIntel,
    generateRoundMapping
} from '../lib/analysis';

const Analyzer = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });

    const isShortJD = formData.jdText.length > 0 && formData.jdText.length < 200;

    const handleAnalyze = () => {
        if (!formData.jdText) return;

        setLoading(true);

        setTimeout(() => {
            const extractedSkills = extractSkills(formData.jdText);
            const baseScore = calculateBaseScore({
                ...formData,
                extractedSkills
            });
            const companyIntel = getCompanyIntel(formData.company);
            const roundMapping = generateRoundMapping(companyIntel, extractedSkills);
            const checklist = generateChecklist(extractedSkills);
            const plan7Days = generatePlan7Days(extractedSkills);
            const questions = generateQuestions(extractedSkills);

            // Initialize skillConfidenceMap
            const skillConfidenceMap = {};
            Object.values(extractedSkills).flat().forEach(skill => {
                skillConfidenceMap[skill] = 'practice';
            });

            const resultEntry = {
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                company: formData.company || "",
                role: formData.role || "",
                jdText: formData.jdText,
                extractedSkills,
                roundMapping,
                checklist,
                plan7Days,
                questions,
                baseScore,
                skillConfidenceMap,
                finalScore: baseScore,
                companyIntel
            };

            saveToHistory(resultEntry);
            localStorage.setItem('latest_analysis', JSON.stringify(resultEntry));

            setLoading(false);
            navigate('/app/results');
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col space-y-2">
                <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                    JD Analyzer
                </h1>
                <p className="text-muted-foreground text-lg">
                    Paste your job description and get a customized preparation plan.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold flex items-center gap-2">
                            <Target className="h-6 w-6 text-primary" />
                            Job Details
                        </CardTitle>
                        <CardDescription>Enter the job information to begin analysis.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Company Name (Optional)</label>
                                <Input
                                    placeholder="e.g. Google, Amazon..."
                                    className="bg-background/50 border-primary/20 focus:border-primary h-12"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Job Role (Optional)</label>
                                <Input
                                    placeholder="e.g. SDE-1, Frontend Engineer..."
                                    className="bg-background/50 border-primary/20 focus:border-primary h-12"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Job Description (Required)</label>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${formData.jdText.length >= 200 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
                                    {formData.jdText.length} chars
                                </span>
                            </div>
                            <Textarea
                                placeholder="Paste the full job description here..."
                                className={`min-h-[300px] bg-background/50 border-primary/20 focus:border-primary resize-none text-base leading-relaxed p-4 transition-all ${isShortJD ? 'border-amber-500/50 bg-amber-500/5' : ''}`}
                                value={formData.jdText}
                                onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                            />

                            {isShortJD && (
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                                    <AlertTriangle className="h-4 w-4 shrink-0" />
                                    This JD is too short to analyze deeply. Paste full JD for better output.
                                </div>
                            )}

                            <p className="text-xs text-muted-foreground text-right">
                                Tip: Longer JDs (800+ chars) give better results.
                            </p>
                        </div>
                        <Button
                            className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 group"
                            onClick={handleAnalyze}
                            disabled={loading || !formData.jdText}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Analyzing Skills...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                                    Generate Readiness Report
                                </>
                            )}
                        </Button>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card className="border-primary/5 bg-gradient-to-br from-primary/5 to-transparent">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold">How it works</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { title: 'Skill Extraction', desc: 'We detect tech stack requirements from the text.' },
                                { title: 'Personalized Plan', desc: 'A 7-day schedule tailored to the job requirements.' },
                                { title: 'Interview Questions', desc: 'Likely technical questions based on skills.' },
                                { title: 'Readiness Score', desc: 'A 0-100 score based on your match for the role.' }
                            ].map((step, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">{step.title}</h4>
                                        <p className="text-xs text-muted-foreground">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Analyzer;
