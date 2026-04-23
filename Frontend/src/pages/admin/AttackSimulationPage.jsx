import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Zap, AlertTriangle, Activity, Target, Play, Square,
    CheckCircle, XCircle, Clock, Server, Database, Wifi, Lock,
    Radio, Eye, Bug, Skull, Globe, Truck, MapPin, Fuel
} from 'lucide-react';
import { Card, Badge, Button, ProgressBar } from '@/components/ui';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

// ===== Attack Types =====
const attackTypes = [
    {
        id: 'ddos',
        name: 'DDoS Attack',
        icon: Zap,
        color: 'danger',
        description: 'Distributed Denial of Service — overwhelming fleet management servers with traffic',
        stages: ['Reconnaissance', 'Botnet Activation', 'Traffic Flood', 'Service Degradation', 'Full Outage'],
        duration: 12000,
    },
    {
        id: 'gps_spoof',
        name: 'GPS Spoofing',
        icon: MapPin,
        color: 'warning',
        description: 'Injecting false GPS signals to manipulate vehicle location data',
        stages: ['Signal Analysis', 'Frequency Lock', 'Signal Injection', 'Route Deviation', 'Tracking Compromise'],
        duration: 10000,
    },
    {
        id: 'data_exfil',
        name: 'Data Exfiltration',
        icon: Database,
        color: 'accent',
        description: 'Extracting sensitive driver and fleet data from internal databases',
        stages: ['Network Scan', 'Credential Harvesting', 'Database Access', 'Data Packaging', 'Exfiltration Complete'],
        duration: 14000,
    },
    {
        id: 'ransomware',
        name: 'Ransomware',
        icon: Lock,
        color: 'danger',
        description: 'Encrypting fleet management systems and demanding ransom',
        stages: ['Payload Delivery', 'Privilege Escalation', 'Lateral Movement', 'Encryption Start', 'Systems Locked'],
        duration: 15000,
    },
    {
        id: 'supply_chain',
        name: 'Supply Chain Attack',
        icon: Truck,
        color: 'warning',
        description: 'Compromising third-party logistics software to infiltrate fleet operations',
        stages: ['Vendor Analysis', 'Package Tampering', 'Update Deployment', 'Backdoor Activation', 'System Infiltration'],
        duration: 13000,
    },
    {
        id: 'phishing',
        name: 'Phishing Campaign',
        icon: Eye,
        color: 'info',
        description: 'Social engineering attacks targeting fleet drivers and admin staff',
        stages: ['Target Profiling', 'Email Crafting', 'Campaign Launch', 'Credential Capture', 'Account Takeover'],
        duration: 11000,
    },
];

// ===== Targets =====
const targets = [
    { id: 'fleet_mgmt', name: 'Fleet Management', icon: Truck, systems: 12 },
    { id: 'gps_tracking', name: 'GPS Tracking', icon: MapPin, systems: 24 },
    { id: 'driver_db', name: 'Driver Database', icon: Database, systems: 3 },
    { id: 'fuel_monitor', name: 'Fuel Monitoring', icon: Fuel, systems: 18 },
    { id: 'api_gateway', name: 'API Gateway', icon: Globe, systems: 5 },
    { id: 'comms', name: 'Communications', icon: Radio, systems: 8 },
];

// ===== Helper — generate random metrics =====
function generateMetrics(progress) {
    return {
        packetsBlocked: Math.floor(progress * 2847 + Math.random() * 500),
        threatsDetected: Math.floor(progress * 14 + Math.random() * 3),
        systemsImpacted: Math.min(Math.floor(progress * 8), 8),
        severityScore: Math.min(Math.round(progress * 9.8 * 10) / 10, 9.8),
    };
}

export default function AttackSimulationPage() {
    const [selectedAttack, setSelectedAttack] = useState(null);
    const [selectedTarget, setSelectedTarget] = useState(null);
    const [simState, setSimState] = useState('idle'); // idle | running | completed
    const [progress, setProgress] = useState(0);
    const [currentStage, setCurrentStage] = useState(0);
    const [metrics, setMetrics] = useState(generateMetrics(0));
    const [logs, setLogs] = useState([]);
    const timerRef = useRef(null);
    const logContainerRef = useRef(null);

    // Auto-scroll logs
    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const addLog = (message, type = 'info') => {
        const ts = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setLogs(prev => [...prev, { ts, message, type }]);
    };

    const startSimulation = () => {
        if (!selectedAttack || !selectedTarget) return;

        const attack = attackTypes.find(a => a.id === selectedAttack);
        const target = targets.find(t => t.id === selectedTarget);

        setSimState('running');
        setProgress(0);
        setCurrentStage(0);
        setLogs([]);
        setMetrics(generateMetrics(0));

        addLog(`Initializing ${attack.name} simulation against ${target.name}...`, 'system');
        addLog(`Target systems: ${target.systems} endpoints detected`, 'info');

        const stageDuration = attack.duration / attack.stages.length;
        const tickInterval = 100;
        let elapsed = 0;
        let stageIndex = 0;

        timerRef.current = setInterval(() => {
            elapsed += tickInterval;
            const pct = Math.min(elapsed / attack.duration, 1);
            setProgress(pct);
            setMetrics(generateMetrics(pct));

            const newStageIndex = Math.min(
                Math.floor(elapsed / stageDuration),
                attack.stages.length - 1
            );

            if (newStageIndex !== stageIndex) {
                stageIndex = newStageIndex;
                setCurrentStage(stageIndex);
                const stageType = stageIndex >= attack.stages.length - 2 ? 'danger' : stageIndex >= 2 ? 'warning' : 'info';
                addLog(`Stage ${stageIndex + 1}: ${attack.stages[stageIndex]}`, stageType);
            }

            if (elapsed >= attack.duration) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                addLog('Simulation complete — generating impact assessment...', 'success');
                setSimState('completed');
            }
        }, tickInterval);
    };

    const resetSimulation = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setSimState('idle');
        setProgress(0);
        setCurrentStage(0);
        setLogs([]);
        setMetrics(generateMetrics(0));
    };

    const attack = selectedAttack ? attackTypes.find(a => a.id === selectedAttack) : null;
    const target = selectedTarget ? targets.find(t => t.id === selectedTarget) : null;

    const colorMap = {
        danger: 'text-danger',
        warning: 'text-warning',
        accent: 'text-accent',
        info: 'text-secondary',
    };

    const bgColorMap = {
        danger: 'bg-danger/15',
        warning: 'bg-warning/15',
        accent: 'bg-accent/15',
        info: 'bg-secondary/15',
    };

    const logTypeColors = {
        system: 'text-secondary',
        info: 'text-text-secondary',
        warning: 'text-warning',
        danger: 'text-danger',
        success: 'text-success',
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
            {/* Header */}
            <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-danger/15">
                            <Shield className="h-6 w-6 text-danger" />
                        </div>
                        Attack Simulation
                    </h1>
                    <p className="text-text-secondary text-sm mt-1">
                        Test fleet cybersecurity defenses with controlled attack scenarios
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    {simState === 'running' && (
                        <Badge variant="danger">
                            <span className="w-2 h-2 rounded-full bg-danger mr-1.5 animate-pulse" />
                            Simulation Active
                        </Badge>
                    )}
                    {simState === 'completed' && (
                        <Badge variant="success">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Complete
                        </Badge>
                    )}
                </div>
            </motion.div>

            {/* Attack Type Selection */}
            {simState === 'idle' && (
                <>
                    <motion.div variants={item}>
                        <h2 className="font-semibold text-sm text-text-secondary mb-3">Select Attack Vector</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {attackTypes.map((a) => {
                                const Icon = a.icon;
                                const isSelected = selectedAttack === a.id;
                                return (
                                    <motion.button
                                        key={a.id}
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setSelectedAttack(a.id)}
                                        className={`text-left p-4 rounded-xl transition-all cursor-pointer ${isSelected
                                                ? `glass-card border-2 !border-${a.color === 'danger' ? 'danger' : a.color === 'warning' ? 'warning' : a.color === 'accent' ? 'accent' : 'secondary'}/40 shadow-lg`
                                                : 'glass-card hover:border-dark-border/40'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={`p-2 rounded-lg ${bgColorMap[a.color]}`}>
                                                <Icon className={`h-5 w-5 ${colorMap[a.color]}`} />
                                            </div>
                                            <h3 className="font-semibold text-sm">{a.name}</h3>
                                        </div>
                                        <p className="text-xs text-text-secondary leading-relaxed">{a.description}</p>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Target Selection */}
                    <motion.div variants={item}>
                        <h2 className="font-semibold text-sm text-text-secondary mb-3">Select Target System</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                            {targets.map((t) => {
                                const Icon = t.icon;
                                const isSelected = selectedTarget === t.id;
                                return (
                                    <motion.button
                                        key={t.id}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => setSelectedTarget(t.id)}
                                        className={`text-center p-4 rounded-xl transition-all cursor-pointer ${isSelected
                                                ? 'glass-card border-2 !border-primary/40 shadow-lg'
                                                : 'glass-card hover:border-dark-border/40'
                                            }`}
                                    >
                                        <Icon className={`h-5 w-5 mx-auto mb-2 ${isSelected ? 'text-primary' : 'text-text-secondary'}`} />
                                        <p className="text-xs font-medium">{t.name}</p>
                                        <p className="text-[10px] text-text-secondary mt-1">{t.systems} systems</p>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Launch Button */}
                    <motion.div variants={item} className="flex justify-center">
                        <Button
                            size="xl"
                            variant={selectedAttack && selectedTarget ? 'danger' : 'secondary'}
                            disabled={!selectedAttack || !selectedTarget}
                            onClick={startSimulation}
                            className="min-w-64"
                        >
                            <Shield className="h-5 w-5" />
                            Initiate Attack Simulation
                        </Button>
                    </motion.div>
                </>
            )}

            {/* Simulation Running / Completed */}
            {simState !== 'idle' && attack && target && (
                <>
                    {/* Threat Metrics */}
                    <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="glass-card rounded-xl p-4 text-center">
                            <Activity className="h-5 w-5 text-danger mx-auto mb-2" />
                            <p className="text-2xl font-bold text-danger">{metrics.packetsBlocked.toLocaleString()}</p>
                            <p className="text-xs text-text-secondary">Packets Intercepted</p>
                        </div>
                        <div className="glass-card rounded-xl p-4 text-center">
                            <AlertTriangle className="h-5 w-5 text-warning mx-auto mb-2" />
                            <p className="text-2xl font-bold text-warning">{metrics.threatsDetected}</p>
                            <p className="text-xs text-text-secondary">Threats Detected</p>
                        </div>
                        <div className="glass-card rounded-xl p-4 text-center">
                            <Server className="h-5 w-5 text-accent mx-auto mb-2" />
                            <p className="text-2xl font-bold text-accent">{metrics.systemsImpacted}</p>
                            <p className="text-xs text-text-secondary">Systems Impacted</p>
                        </div>
                        <div className="glass-card rounded-xl p-4 text-center">
                            <Skull className="h-5 w-5 text-danger mx-auto mb-2" />
                            <p className="text-2xl font-bold text-danger">{metrics.severityScore}</p>
                            <p className="text-xs text-text-secondary">Severity Score</p>
                        </div>
                    </motion.div>

                    {/* Simulation Progress + Stages */}
                    <motion.div variants={item} className="grid lg:grid-cols-2 gap-6">
                        {/* Left — Progress + Stages */}
                        <Card>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className={`p-2 rounded-lg ${bgColorMap[attack.color]}`}>
                                        <attack.icon className={`h-4 w-4 ${colorMap[attack.color]}`} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm">{attack.name}</h3>
                                        <p className="text-xs text-text-secondary">→ {target.name}</p>
                                    </div>
                                </div>
                                <span className="text-lg font-bold text-primary">{Math.round(progress * 100)}%</span>
                            </div>

                            <ProgressBar
                                value={Math.round(progress * 100)}
                                color={progress > 0.8 ? 'danger' : progress > 0.5 ? 'warning' : 'primary'}
                                size="lg"
                                showLabel={false}
                            />

                            {/* Stage Timeline */}
                            <div className="mt-6 space-y-3">
                                {attack.stages.map((stage, i) => {
                                    const isActive = i === currentStage && simState === 'running';
                                    const isDone = i < currentStage || simState === 'completed';
                                    return (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isDone ? 'bg-success/20' : isActive ? 'bg-danger/20 animate-pulse' : 'bg-dark-lighter/50'
                                                }`}>
                                                {isDone ? (
                                                    <CheckCircle className="h-4 w-4 text-success" />
                                                ) : isActive ? (
                                                    <Zap className="h-4 w-4 text-danger" />
                                                ) : (
                                                    <span className="text-xs text-text-secondary">{i + 1}</span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className={`text-sm font-medium ${isDone ? 'text-success' : isActive ? 'text-danger' : 'text-text-secondary'}`}>
                                                    {stage}
                                                </p>
                                            </div>
                                            {isActive && <span className="text-[10px] text-danger font-medium animate-pulse">ACTIVE</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>

                        {/* Right — Live Log */}
                        <Card className="flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Bug className="h-4 w-4 text-secondary" />
                                    <h3 className="font-semibold text-sm">Live Activity Log</h3>
                                </div>
                                {simState === 'running' && (
                                    <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                                )}
                            </div>
                            <div
                                ref={logContainerRef}
                                className="flex-1 bg-dark/50 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-y-auto max-h-80 min-h-48"
                            >
                                {logs.length === 0 && (
                                    <p className="text-text-secondary/50">Waiting for simulation data...</p>
                                )}
                                {logs.map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-start gap-2"
                                    >
                                        <span className="text-text-secondary/50 shrink-0">[{log.ts}]</span>
                                        <span className={logTypeColors[log.type] || 'text-text-secondary'}>
                                            {log.message}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>

                    {/* Impact Assessment (shown after completion) */}
                    <AnimatePresence>
                        {simState === 'completed' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                            >
                                <Card className="border-l-4 border-danger">
                                    <div className="flex items-center gap-2 mb-5">
                                        <AlertTriangle className="h-5 w-5 text-danger" />
                                        <h3 className="font-semibold">Impact Assessment Report</h3>
                                    </div>

                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                        <div className="glass rounded-xl p-4">
                                            <p className="text-xs text-text-secondary mb-1">Overall Risk Rating</p>
                                            <p className="text-3xl font-bold text-danger">Critical</p>
                                            <p className="text-xs text-text-secondary mt-1">Severity: {metrics.severityScore}/10</p>
                                        </div>
                                        <div className="glass rounded-xl p-4">
                                            <p className="text-xs text-text-secondary mb-1">Systems Compromised</p>
                                            <p className="text-3xl font-bold text-warning">{metrics.systemsImpacted}/{target.systems}</p>
                                            <p className="text-xs text-text-secondary mt-1">{Math.round(metrics.systemsImpacted / target.systems * 100)}% of {target.name}</p>
                                        </div>
                                        <div className="glass rounded-xl p-4">
                                            <p className="text-xs text-text-secondary mb-1">Estimated Recovery</p>
                                            <p className="text-3xl font-bold text-secondary">4-8h</p>
                                            <p className="text-xs text-text-secondary mt-1">With incident response team</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <h4 className="text-sm font-semibold text-text-secondary">Recommendations</h4>
                                        {[
                                            'Deploy network segmentation between fleet management and GPS subsystems',
                                            'Enable multi-factor authentication for all admin-level accounts',
                                            'Implement real-time intrusion detection on API gateway endpoints',
                                            'Schedule quarterly penetration testing with updated threat models',
                                            'Establish automated failover procedures for critical fleet services',
                                        ].map((rec, i) => (
                                            <div key={i} className="flex items-start gap-2">
                                                <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                                <p className="text-sm text-text-secondary">{rec}</p>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Controls */}
                    <motion.div variants={item} className="flex justify-center gap-3">
                        {simState === 'running' && (
                            <Button variant="danger" onClick={resetSimulation}>
                                <Square className="h-4 w-4" />
                                Abort Simulation
                            </Button>
                        )}
                        {simState === 'completed' && (
                            <Button variant="primary" onClick={resetSimulation}>
                                <Play className="h-4 w-4" />
                                Run New Simulation
                            </Button>
                        )}
                    </motion.div>
                </>
            )}
        </motion.div>
    );
}
