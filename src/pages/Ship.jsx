import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Rocket, ShieldAlert, CheckCircle2, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';

const Ship = () => {
    const navigate = useNavigate();
    const [isChecked, setIsChecked] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkStatus = () => {
            const saved = localStorage.getItem('prp_test_checklist');
            if (saved) {
                const checklist = JSON.parse(saved);
                const passedCount = Object.values(checklist).filter(Boolean).length;
                setIsChecked(passedCount === 10);
            }
            setLoading(false);
        };

        checkStatus();
    }, []);

    if (loading) return null;

    if (!isChecked) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in fade-in duration-500">
                <Card className="max-w-md w-full border-destructive/20 shadow-2xl relative overflow-hidden bg-destructive/[0.02]">
                    <div className="absolute top-0 left-0 w-full h-1 bg-destructive" />
                    <CardHeader className="text-center pb-2">
                        <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                            <ShieldAlert className="h-8 w-8 text-destructive" />
                        </div>
                        <CardTitle className="text-2xl font-black">Shipping Locked</CardTitle>
                        <CardDescription className="text-destructive font-medium uppercase tracking-widest text-[10px] mt-1">Safety Override Active</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center space-y-6 pb-8">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            You cannot release this version to production yet.
                            The <span className="font-bold text-foreground underline decoration-destructive/30">Total Quality Management</span> policy requires 100% test completion.
                        </p>

                        <div className="p-4 rounded-xl bg-muted border border-border text-left space-y-2">
                            <p className="text-xs font-black uppercase text-muted-foreground tracking-tighter">Requirement</p>
                            <p className="text-sm font-bold flex items-center gap-2 text-foreground">
                                <ArrowRight className="h-4 w-4 text-destructive" />
                                10/10 QA Checklist Items
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <Button
                                onClick={() => navigate('/prp/07-test')}
                                className="w-full bg-foreground text-background font-black h-12 hover:scale-[1.02] transition-transform"
                            >
                                Go to Checklist
                            </Button>
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/app/dashboard')}
                                className="text-xs font-bold gap-2"
                            >
                                <ArrowLeft className="h-3 w-3" /> Return to Platform
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in zoom-in-95 fade-in duration-700">
            <Card className="max-w-2xl w-full border-emerald-500/20 shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)] bg-gradient-to-b from-emerald-500/[0.05] to-transparent relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />

                {/* Decorative background elements */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />

                <CardHeader className="text-center pb-2 relative z-10">
                    <div className="mx-auto w-24 h-24 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-6 rotate-3 shadow-2xl shadow-emerald-500/20 animate-bounce">
                        <Rocket className="h-12 w-12" />
                    </div>
                    <CardTitle className="text-4xl font-black tracking-tighter">Ready for Liftoff</CardTitle>
                    <CardDescription className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mt-2">Production Build Verified</CardDescription>
                </CardHeader>

                <CardContent className="text-center space-y-8 pb-12 relative z-10">
                    <div className="max-w-md mx-auto space-y-4">
                        <p className="text-muted-foreground text-lg font-medium leading-relaxed">
                            Congratulations! Your builds of the <span className="text-foreground font-black italic">Placement Readiness Platform</span> have passed all rigorous validation tests.
                        </p>

                        <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-left">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
                                    <CheckCircle2 className="h-5 w-5 text-white" />
                                </div>
                                <p className="font-bold text-foreground">Shipment Manifest</p>
                            </div>
                            <ul className="grid grid-cols-2 gap-3">
                                {['Core Analysis', 'Skill Graph', 'Plan Gen', 'History Sync', 'Toggling', 'Export Module'].map(s => (
                                    <li key={s} className="text-xs font-bold text-emerald-700/70 flex items-center gap-2 bg-white/50 p-2 rounded-lg border border-emerald-500/5">
                                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 px-8">
                        <Button
                            variant="outline"
                            className="flex-1 font-bold h-12 border-emerald-500/20 hover:bg-emerald-500/5"
                        >
                            View Source Code <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                        <Button
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black h-12 shadow-xl shadow-emerald-600/20"
                        >
                            Confirm Production Deployment
                        </Button>
                    </div>

                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                        Deployment ID: PRP-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default Ship;
