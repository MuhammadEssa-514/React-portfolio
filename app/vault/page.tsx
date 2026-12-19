'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LogOut,
    Eye,
    Download,
    Plus,
    Terminal,
    Activity,
    Database,
    X,
    ShieldCheck,
    Wifi,
    Cpu,
    Radar
} from 'lucide-react';
import { personalData } from '@/data/personalVaultData';

interface PrivateFile {
    id: string;
    name: string;
    fileName: string;
    type: string;
    size: string;
    date: string;
    category: string;
}

const vaultDocuments: PrivateFile[] = [
    { id: '1', name: 'CNIC Front', fileName: 'cnic_front.jpg', type: 'image', size: '128 KB', date: '2023-10-15', category: 'Identity' },
    { id: '2', name: 'CNIC Back', fileName: 'cnic_back.jpg', type: 'image', size: '80 KB', date: '2023-10-15', category: 'Identity' },
    { id: '10', name: 'Domicile', fileName: 'domicile.jpg', type: 'image', size: '130 KB', date: '2023-10-15', category: 'Identity' },
    { id: '3', name: 'Matric Marksheet', fileName: 'matric_marksheet.jpg', type: 'image', size: '201 KB', date: '2023-11-20', category: 'Matric' },
    { id: '4', name: 'Matric Degree', fileName: 'matric_degree.jpg', type: 'image', size: '123 KB', date: '2023-11-20', category: 'Matric' },
    { id: '11', name: 'APS Character Certificate', fileName: 'APScharacterCertificate.jpg', type: 'image', size: '157 KB', date: '2023-11-20', category: 'Matric' },
    { id: '5', name: 'FSc Marksheet', fileName: 'fsc_marksheet.jpg', type: 'image', size: '163 KB', date: '2023-12-05', category: 'FSc' },
    { id: '6', name: 'FSc Degree', fileName: 'fsc_degree.jpg', type: 'image', size: '128 KB', date: '2023-12-05', category: 'FSc' },
    { id: '7', name: 'ADCS Degree', fileName: 'adcs_degree.jpg', type: 'image', size: '142 KB', date: '2024-01-10', category: 'ADCS' },
    { id: '12', name: 'KIU Admission Fee Slip', fileName: 'kiuAdmissionFeeSlip.jpg', type: 'image', size: '184 KB', date: '2024-01-20', category: 'ADCS' },
    { id: '13', name: 'KIU Admission Slip Chalan', fileName: 'kiuAdmissionSlipChalan.jpg', type: 'image', size: '183 KB', date: '2024-01-20', category: 'ADCS' },
    { id: '14', name: '70ty Bike Doc', fileName: '70tyBikeDoc.jpg', type: 'image', size: '120 KB', date: '2024-02-15', category: 'Other' },
];

const categories = ['All', 'Identity', 'Matric', 'FSc', 'ADCS', 'Other', 'Passwords'];

export default function VaultDashboard() {
    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [previewFile, setPreviewFile] = useState<PrivateFile | null>(null);
    const [booting, setBooting] = useState(true);
    const [bootLines, setBootLines] = useState<string[]>([]);
    const [systemLogs, setSystemLogs] = useState<string[]>([
        '[INIT] VAULT_KERNEL_MOUNTED: /dev/nvme0n1p1',
        '[AUTH] CLEARANCE_LEVEL_5: VERIFIED',
    ]);
    const [cpuUsage, setCpuUsage] = useState(42);
    const [ramUsage, setRamUsage] = useState(61);
    const [networkSpeed, setNetworkSpeed] = useState(740);
    const [packets, setPackets] = useState(64210);
    const [latency, setLatency] = useState(14);
    const [localIpOctet, setLocalIpOctet] = useState(108);
    const [networkBars, setNetworkBars] = useState<number[][]>(() =>
        Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 24 }, (_, c) => 30 + ((r * 17 + c * 23) % 70))
        )
    );

    // Interactive Hacker CLI State
    const [cliInput, setCliInput] = useState('');
    const [cliHistory, setCliHistory] = useState<string[]>([
        'ESSA_OS v5.4.0 [TTY1] :: TYPE "help" FOR COMMANDS',
    ]);
    const cliEndRef = useRef<HTMLDivElement>(null);

    // Boot Sequence Effect
    useEffect(() => {
        const sequence = [
            'INITIALIZING_KERNEL v5.4.0-sec...',
            'BYPASSING_FIREWALL_V4... [OK]',
            'HANDSHAKE: AES-256-GCM [ESTABLISHED]',
            'DECRYPTING_VAULT_NODE_0x05...',
            'MOUNTING_DRIVES: /IDENTITY /MATRIC /FSC /ADCS... [DONE]',
            'ACCESS_GRANTED_LEVEL_5',
            'WELCOME_ROOT_OPERATOR',
        ];

        let delay = 0;
        const timers: ReturnType<typeof setTimeout>[] = [];
        sequence.forEach((line, i) => {
            const t = setTimeout(() => {
                setBootLines((prev) => [...prev, line]);
                if (i === sequence.length - 1) {
                    const doneTimer = setTimeout(() => setBooting(false), 550);
                    timers.push(doneTimer);
                }
            }, delay);
            timers.push(t);
            delay += 160 + (i * 30);
        });

        return () => timers.forEach(clearTimeout);
    }, []);

    // Live System Logs
    useEffect(() => {
        if (booting) return;

        const logMessages = [
            '[AUTH] Session token validated: ROOT_ADMIN',
            '[NET] Encrypted packet RX: 10.0.4.21:443',
            '[SYS] Memory page locked: 2048MB AES',
            '[SEC] Intrusion detection: 0 threats',
            '[DB] Indexed vault_entries: 12 records',
            '[NET] Uplink throughput: 10Gbps',
            '[SYS] Core temp nominal: 41°C',
            '[AUTH] Zero-trust heartbeat: OK',
        ];

        const interval = setInterval(() => {
            const randomLog = logMessages[Math.floor(Math.random() * logMessages.length)];
            const timestamp = new Date().toLocaleTimeString();
            setSystemLogs((prev) => [...prev.slice(-5), `[${timestamp}] ${randomLog}`]);
        }, 2600);

        return () => clearInterval(interval);
    }, [booting]);

    // Live Telemetry Stats Animation (Hydration-safe)
    useEffect(() => {
        if (booting) return;

        const interval = setInterval(() => {
            setCpuUsage(Math.floor(Math.random() * 35) + 32);
            setRamUsage(Math.floor(Math.random() * 25) + 52);
            setNetworkSpeed(Math.floor(Math.random() * 480) + 510);
            setPackets((p) => p + Math.floor(Math.random() * 120 + 25));
            setLatency(Math.floor(Math.random() * 14 + 9));
            setLocalIpOctet(Math.floor(Math.random() * 200 + 20));
            setNetworkBars(
                Array.from({ length: 5 }, () =>
                    Array.from({ length: 24 }, () => Math.floor(Math.random() * 85 + 15))
                )
            );
        }, 2000);

        return () => clearInterval(interval);
    }, [booting]);

    useEffect(() => {
        cliEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [cliHistory]);

    const handleLogout = async () => {
        await fetch('/api/vault/auth', { method: 'DELETE' });
        router.push('/vault/login');
    };

    const runCliCommand = (rawCmd: string) => {
        const trimmed = rawCmd.trim();
        if (!trimmed) return;

        const parts = trimmed.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const arg = parts.slice(1).join(' ');

        const appendLines = (lines: string[]) => {
            setCliHistory((prev) => [...prev.slice(-18), `$ ${trimmed}`, ...lines]);
        };

        if (cmd === 'clear' || cmd === 'cls') {
            setCliHistory(['[TTY1] BUFFER_CLEARED']);
            return;
        }

        if (cmd === 'help') {
            appendLines([
                'AVAILABLE_COMMANDS:',
                '  ls              -> list files in active drive',
                '  open <id|name>  -> decrypt & preview entry (e.g. open 1)',
                '  filter <drive>  -> switch drive (all, identity, matric, fsc, adcs, other)',
                '  scan            -> run network & firewall diagnostic',
                '  status          -> print node & encryption status',
                '  clear           -> clear terminal buffer',
                '  exit            -> terminate root session',
            ]);
            return;
        }

        if (cmd === 'ls' || cmd === 'dir') {
            const list = filteredFiles.map(
                (f) => `  [0x${f.id.padStart(4, '0')}] ${f.name.toUpperCase()} (${f.size})`
            );
            appendLines(list.length ? list : ['  (0 entries in current filter)']);
            return;
        }

        if (cmd === 'status' || cmd === 'whoami') {
            appendLines([
                `USER: root_admin | CLEARANCE: LEVEL_5`,
                `NODE: 192.168.1.${localIpOctet}:8443 | CIPHER: AES-256-GCM`,
                `CPU: ${cpuUsage}% | RAM: ${ramUsage}% | UPLINK: ${networkSpeed}Mbps`,
            ]);
            return;
        }

        if (cmd === 'scan') {
            appendLines([
                '[SCAN] Probing local subnet 192.168.1.0/24...',
                '[SCAN] Port 443/HTTPS2: OPEN (ENCRYPTED)',
                '[SCAN] Firewall ruleset: STRICT_DROP // 0 INTRUSIONS',
            ]);
            return;
        }

        if (cmd === 'filter' || cmd === 'cd') {
            const matched = categories.find(
                (c) => c.toLowerCase() === arg.toLowerCase().replace('/', '')
            );
            if (matched) {
                setActiveCategory(matched);
                appendLines([`[MOUNT] Switched active drive -> /${matched.toUpperCase()}`]);
            } else {
                appendLines([`[ERR] Unknown drive "${arg}". Try: ${categories.join(', ')}`]);
            }
            return;
        }

        if (cmd === 'open' || cmd === 'exec') {
            if (!arg) {
                appendLines(['[ERR] Usage: open <id|name>']);
                return;
            }
            const target = vaultDocuments.find(
                (f) =>
                    f.id === arg ||
                    f.name.toLowerCase().includes(arg.toLowerCase()) ||
                    f.fileName.toLowerCase().includes(arg.toLowerCase())
            );
            if (target) {
                setPreviewFile(target);
                appendLines([`[EXEC] Mounting decrypted view: ${target.name.toUpperCase()}`]);
            } else {
                appendLines([`[ERR] Entry "${arg}" not found.`]);
            }
            return;
        }

        if (cmd === 'exit' || cmd === 'logout') {
            appendLines(['[SYS] Terminating root session...']);
            handleLogout();
            return;
        }

        appendLines([`[ERR] Command not found: "${cmd}". Type "help".`]);
    };

    const handleCliSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        runCliCommand(cliInput);
        setCliInput('');
    };

    const handleDownload = (fileName: string) => {
        const imageDocuments = ['kiuAdmissionFeeSlip.jpg', 'kiuAdmissionSlipChalan.jpg', '70tyBikeDoc.jpg'];

        if (imageDocuments.includes(fileName)) {
            const link = document.createElement('a');
            link.href = `/api/vault/files/${fileName}?download=true&t=${Date.now()}`;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            let content = '';
            let downloadFileName = '';

            if (fileName === 'cnic_front.jpg') {
                downloadFileName = 'CNIC_Front_Data.txt';
                content = `CNIC FRONT SIDE DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME: ${personalData.identity.cnic.fullName}
FATHER NAME: ${personalData.identity.cnic.fatherName}
CNIC NUMBER: ${personalData.identity.cnic.cnicNumber}
DATE OF BIRTH: ${personalData.identity.cnic.dateOfBirth}
DATE OF ISSUE: ${personalData.identity.cnic.dateOfIssue}
EXPIRY DATE: ${personalData.identity.cnic.expiryDate}`;
            } else if (fileName === 'cnic_back.jpg') {
                downloadFileName = 'CNIC_Back_Data.txt';
                content = `CNIC BACK SIDE DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ADDRESS:
${personalData.identity.cnic.address}`;
            } else if (fileName === 'domicile.jpg') {
                downloadFileName = 'Domicile_Certificate.txt';
                content = `DOMICILE CERTIFICATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME: ${personalData.identity.domicile.name}
FATHER NAME: ${personalData.identity.domicile.fatherName}
DISTRICT: ${personalData.identity.domicile.district}
DATE OF ISSUE: ${personalData.identity.domicile.dateOfIssue}`;
            } else if (fileName === 'matric_marksheet.jpg') {
                downloadFileName = 'Matric_Marksheet.txt';
                const subjects = personalData.education.matricMarksheet.subjects
                    .map(s => `${s.name.padEnd(25)} ${s.totalMarks}  ${s.obtainedMarks}  ${s.grade}`)
                    .join('\n');
                content = `SECONDARY SCHOOL CERTIFICATE - MARKSHEET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STUDENT NAME: ${personalData.education.matricMarksheet.studentName}
FATHER NAME: ${personalData.education.matricMarksheet.fatherName}
ROLL NUMBER: ${personalData.education.matricMarksheet.rollNumber}
BOARD: ${personalData.education.matricMarksheet.board}
YEAR: ${personalData.education.matricMarksheet.year}

SUBJECT WISE MARKS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${'Subject'.padEnd(25)} Max  Obt  Grade
${subjects}

TOTAL MARKS: ${personalData.education.matricMarksheet.totalMarks}
PERCENTAGE: ${personalData.education.matricMarksheet.percentage}
GRADE: ${personalData.education.matricMarksheet.grade}`;
            } else if (fileName === 'matric_degree.jpg') {
                downloadFileName = 'Matric_Degree.txt';
                content = `DEGREE CERTIFICATE
SECONDARY SCHOOL CERTIFICATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is to certify that:
${personalData.education.matricDegree.studentName}

Son/Daughter of: ${personalData.education.matricDegree.fatherName}

Has passed the ${personalData.education.matricDegree.examination}

ROLL NUMBER: ${personalData.education.matricDegree.rollNumber}
YEAR: ${personalData.education.matricDegree.year}

GRADE OBTAINED: ${personalData.education.matricDegree.grade}

${personalData.education.matricDegree.board}
Issued: ${personalData.education.matricDegree.dateOfIssue}`;
            } else if (fileName === 'fsc_marksheet.jpg') {
                downloadFileName = 'FSc_Marksheet.txt';
                const subjects = personalData.education.fscMarksheet.subjects
                    .map(s => `${s.name.padEnd(25)} ${s.totalMarks}  ${s.obtainedMarks}  ${s.grade}`)
                    .join('\n');
                content = `HIGHER SECONDARY SCHOOL CERTIFICATE - MARKSHEET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STUDENT NAME: ${personalData.education.fscMarksheet.studentName}
FATHER NAME: ${personalData.education.fscMarksheet.fatherName}
ROLL NUMBER: ${personalData.education.fscMarksheet.rollNumber}
BOARD: ${personalData.education.fscMarksheet.board}
GROUP: ${personalData.education.fscMarksheet.group}
YEAR: ${personalData.education.fscMarksheet.year}

SUBJECT WISE MARKS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${'Subject'.padEnd(25)} Max  Obt  Grade
${subjects}

TOTAL MARKS: ${personalData.education.fscMarksheet.totalMarks}
PERCENTAGE: ${personalData.education.fscMarksheet.percentage}
GRADE: ${personalData.education.fscMarksheet.grade}`;
            } else if (fileName === 'fsc_degree.jpg') {
                downloadFileName = 'FSc_Degree.txt';
                content = `DEGREE CERTIFICATE
HIGHER SECONDARY SCHOOL CERTIFICATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is to certify that:
${personalData.education.fscDegree.studentName}

Son/Daughter of: ${personalData.education.fscDegree.fatherName}

Has passed the ${personalData.education.fscDegree.examination}
Group: ${personalData.education.fscDegree.group}

ROLL NUMBER: ${personalData.education.fscDegree.rollNumber}
YEAR: ${personalData.education.fscDegree.year}

GRADE OBTAINED: ${personalData.education.fscDegree.grade}

${personalData.education.fscDegree.board}
Issued: ${personalData.education.fscDegree.dateOfIssue}`;
            } else if (fileName === 'adcs_degree.jpg') {
                downloadFileName = 'ADCS_Degree.txt';
                content = `ASSOCIATE DEGREE CERTIFICATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME: ${personalData.education.adcs.studentName}
REGISTRATION NUMBER: ${personalData.education.adcs.registrationNumber}
PROGRAM: ${personalData.education.adcs.program}
INSTITUTION: ${personalData.education.adcs.institution}
SESSION: ${personalData.education.adcs.session}
MAJOR: ${personalData.education.adcs.major}

CGPA: ${personalData.education.adcs.cgpa}
YEAR: ${personalData.education.adcs.year}`;
            } else if (fileName === 'APScharacterCertificate.jpg') {
                downloadFileName = 'Character_Certificate.txt';
                content = `CHARACTER CERTIFICATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME: ${personalData.education.apsCharacter.studentName}
FATHER NAME: ${personalData.education.apsCharacter.fatherName}
SCHOOL: ${personalData.education.apsCharacter.school}
LOCATION: ${personalData.education.apsCharacter.location}

PERIOD OF STUDY: ${personalData.education.apsCharacter.period}

CONDUCT: ${personalData.education.apsCharacter.conduct}
CHARACTER: ${personalData.education.apsCharacter.character}

PRINCIPAL: ${personalData.education.apsCharacter.principalName}
DATE OF ISSUE: ${personalData.education.apsCharacter.dateOfIssue}`;
            } else {
                downloadFileName = fileName.replace(/\.[^/.]+$/, '.txt');
                content = `Document: ${fileName}\nNo data available for export.`;
            }

            const blob = new Blob([content], { type: 'text/plain' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = downloadFileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        }
    };

    const handlePreview = (file: PrivateFile) => {
        setPreviewFile(file);
    };

    const filteredFiles = vaultDocuments.filter(f => {
        const matchesCategory = activeCategory === 'All' || f.category === activeCategory;
        const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (booting) {
        return (
            <div className="vault-root min-h-screen bg-black text-[#00ff41] pt-20 md:pt-28 px-4 sm:px-8 pb-20 flex flex-col justify-end">
                <style jsx global>{`
                    .vault-root, .vault-root * {
                        font-family: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace !important;
                    }
                `}</style>
                <div className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.06] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                {bootLines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs sm:text-sm md:text-base font-bold tracking-wider mb-1.5"
                    >
                        <span className="opacity-50 mr-2">[SYS]</span>
                        {`> ${line}`}
                    </motion.div>
                ))}
                <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.7 }}
                    className="w-3 h-5 bg-[#00ff41] mt-2"
                />
            </div>
        );
    }

    return (
        <div className="vault-root min-h-screen bg-[#020503] text-[#00ff41] pt-16 md:pt-24 pb-24 lg:pb-10 selection:bg-[#00ff41] selection:text-black overflow-x-hidden relative">
            <style jsx global>{`
                .vault-root, .vault-root * {
                    font-family: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace !important;
                }
            `}</style>

            {/* CRT Scanline Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.04] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            {/* Cyber Grid Backdrop */}
            <div
                className="fixed inset-0 pointer-events-none z-0 opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(0, 255, 65, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 65, 0.08) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                }}
            />

            {/* Vault Command Bar (Positioned cleanly below Fixed Navbar) */}
            <header className="border-y border-[#00ff41]/30 bg-black/90 sticky top-16 md:top-24 z-30 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <Terminal size={18} className="text-[#00ff41] animate-pulse shrink-0" />
                        <span className="text-xs sm:text-base font-black tracking-[0.15em] uppercase truncate">
                            ROOT@VAULT_0x05:~#
                        </span>
                        <span className="hidden md:inline-block px-2 py-0.5 text-[10px] bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41]">
                            LVL_5_CLEARANCE
                        </span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-red-500/60 text-red-400 hover:bg-red-500 hover:text-black transition-all text-[10px] sm:text-xs font-black tracking-widest uppercase shrink-0 cursor-pointer"
                    >
                        <LogOut size={13} />
                        <span>[TERMINATE]</span>
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 relative z-10">
                {/* Top Status Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                    <div className="border border-[#00ff41]/35 bg-black/85 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[9px] opacity-60 tracking-widest">SYSTEM_STATUS</span>
                            <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                        </div>
                        <div className="text-lg sm:text-xl font-black tracking-wider">ONLINE</div>
                    </div>
                    <div className="border border-[#00ff41]/35 bg-black/85 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1 tracking-widest">ACTIVE_NODES</div>
                        <div className="text-lg sm:text-xl font-black">{filteredFiles.length}/{vaultDocuments.length}</div>
                    </div>
                    <div className="border border-[#00ff41]/35 bg-black/85 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1 tracking-widest">CIPHER_SUITE</div>
                        <div className="text-lg sm:text-xl font-black">AES-256</div>
                    </div>
                    <div className="border border-[#00ff41]/35 bg-black/85 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1 tracking-widest">THREAT_LEVEL</div>
                        <div className="text-lg sm:text-xl font-black text-[#00ff41]">0_DETECTED</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-3 space-y-4">
                        {/* Search Node */}
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-[#00ff41] opacity-15 group-focus-within:opacity-45 blur-sm transition-all"></div>
                            <div className="relative flex items-center bg-black border border-[#00ff41]/60">
                                <span className="pl-3 text-[#00ff41] opacity-70 text-xs">$</span>
                                <input
                                    type="text"
                                    placeholder="grep search_query..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent border-none py-2.5 px-2 text-xs sm:text-sm focus:ring-0 text-[#00ff41] placeholder:text-[#00ff41]/35 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Mounted Drives */}
                        <div className="border border-[#00ff41]/25 bg-black/85 p-3">
                            <h3 className="text-[10px] font-black text-[#00ff41]/70 mb-3 border-b border-[#00ff41]/25 pb-1.5 tracking-widest">
                                [MOUNTED_DRIVES]
                            </h3>
                            <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-all border-l-2 cursor-pointer ${activeCategory === cat
                                            ? 'bg-[#00ff41]/15 text-[#00ff41] border-[#00ff41] font-bold shadow-[inset_4px_0_10px_rgba(0,255,65,0.12)]'
                                            : 'text-[#00ff41]/50 border-transparent hover:bg-[#00ff41]/5 hover:text-[#00ff41]/85'
                                            }`}
                                    >
                                        <span>/{cat.toUpperCase()}</span>
                                        {activeCategory === cat && <span className="animate-pulse">_</span>}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Live System Logs */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3">
                            <div className="flex items-center gap-2 mb-2.5 border-b border-[#00ff41]/20 pb-2">
                                <Activity size={12} className="text-[#00ff41]" />
                                <span className="text-[10px] font-black tracking-wider">LIVE_KERNEL_LOGS</span>
                            </div>
                            <div className="space-y-1 text-[10px] h-32 overflow-hidden">
                                {systemLogs.map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-[#00ff41]/75 truncate"
                                    >
                                        {log}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Center Workspace: Interactive Hacker CLI + Vault Entries */}
                    <div className="lg:col-span-6 space-y-4">
                        {/* Interactive Hacker Shell */}
                        <div className="border border-[#00ff41]/45 bg-black/95 shadow-[0_0_25px_rgba(0,255,65,0.08)]">
                            <div className="flex items-center justify-between px-3 py-1.5 bg-[#00ff41]/10 border-b border-[#00ff41]/25 text-[10px]">
                                <span className="font-bold tracking-wider flex items-center gap-1.5">
                                    <Terminal size={12} /> INTERACTIVE_ROOT_SHELL
                                </span>
                                <div className="flex items-center gap-1.5">
                                    {['help', 'ls', 'scan', 'clear'].map((cmd) => (
                                        <button
                                            key={cmd}
                                            type="button"
                                            onClick={() => runCliCommand(cmd)}
                                            className="px-1.5 py-0.5 border border-[#00ff41]/30 hover:bg-[#00ff41] hover:text-black transition-colors text-[9px] uppercase cursor-pointer"
                                        >
                                            {cmd}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="p-3 h-32 overflow-y-auto text-[11px] space-y-1 bg-black/80">
                                {cliHistory.map((line, i) => (
                                    <div
                                        key={i}
                                        className={
                                            line.startsWith('$ ')
                                                ? 'text-white font-bold'
                                                : line.startsWith('[ERR]')
                                                    ? 'text-red-400'
                                                    : 'text-[#00ff41]/85 whitespace-pre-wrap'
                                        }
                                    >
                                        {line}
                                    </div>
                                ))}
                                <div ref={cliEndRef} />
                            </div>
                            <form
                                onSubmit={handleCliSubmit}
                                className="flex items-center border-t border-[#00ff41]/25 bg-black px-3 py-2"
                            >
                                <span className="text-xs font-bold text-[#00ff41] mr-2 shrink-0">
                                    root@vault:~$
                                </span>
                                <input
                                    type="text"
                                    value={cliInput}
                                    onChange={(e) => setCliInput(e.target.value)}
                                    placeholder='type "help", "ls", "open 1", "scan"...'
                                    className="w-full bg-transparent text-xs text-white placeholder:text-[#00ff41]/30 focus:outline-none"
                                />
                            </form>
                        </div>

                        {/* Vault Entries Header */}
                        <div className="flex items-center justify-between border-b border-[#00ff41]/25 pb-2">
                            <h3 className="text-xs font-black text-[#00ff41] uppercase tracking-[0.2em] flex items-center gap-2">
                                <Database size={14} />
                                VAULT_ENTRIES: {filteredFiles.length}
                            </h3>
                            <span className="text-[10px] text-[#00ff41]/60">
                                DRIVE: /{activeCategory.toUpperCase()}
                            </span>
                        </div>

                        {/* Vault Entries List */}
                        <div className="grid grid-cols-1 gap-3">
                            {filteredFiles.map((file, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.04 }}
                                    key={file.id}
                                    className="group relative p-3.5 sm:p-4 border border-[#00ff41]/25 bg-black/90 hover:bg-[#00ff41]/5 hover:border-[#00ff41] transition-all duration-200"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                                        <div className="flex items-center gap-3.5 flex-1 min-w-0">
                                            <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center border border-[#00ff41]/35 text-[#00ff41] group-hover:scale-105 transition-transform">
                                                {file.type === 'pdf' ? <Database size={18} /> : <Eye size={18} />}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                    <span className="text-[9px] bg-[#00ff41] text-black px-1.5 font-bold">
                                                        0x{file.id.padStart(4, '0')}
                                                    </span>
                                                    <span className="text-[9px] text-[#00ff41]/55 uppercase">
                                                        rwx-r-x // {file.category.toUpperCase()}
                                                    </span>
                                                </div>
                                                <h4 className="text-xs sm:text-sm font-bold text-[#00ff41] truncate tracking-wider">
                                                    {file.name.toUpperCase()}
                                                </h4>
                                                <p className="text-[10px] text-[#00ff41]/60 truncate">
                                                    {file.fileName} :: {file.size}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0 justify-end">
                                            <button
                                                onClick={() => handlePreview(file)}
                                                className="flex items-center gap-1.5 text-[10px] font-bold text-[#00ff41] hover:bg-[#00ff41] hover:text-black px-2.5 py-1.5 border border-[#00ff41]/70 transition-colors uppercase tracking-wider cursor-pointer"
                                            >
                                                <Eye size={12} />
                                                <span>[ EXECUTE ]</span>
                                            </button>
                                            <button
                                                onClick={() => handleDownload(file.fileName)}
                                                className="flex items-center gap-1.5 text-[10px] font-bold text-[#00ff41] hover:bg-[#00ff41] hover:text-black px-2.5 py-1.5 border border-[#00ff41]/70 transition-colors uppercase tracking-wider cursor-pointer"
                                            >
                                                <Download size={12} />
                                                <span>[ EXTRACT ]</span>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredFiles.length === 0 && (
                            <div className="text-center py-16 border border-dashed border-[#00ff41]/20 bg-black/60">
                                <Plus className="mx-auto text-[#00ff41]/30 mb-3 animate-pulse" size={44} />
                                <p className="text-[#00ff41]/60 text-xs uppercase tracking-widest">
                                    0_RECORDS_MATCHED // ADJUST_QUERY
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar - Cyber Radar & System Telemetry */}
                    <aside className="lg:col-span-3 space-y-4">
                        {/* Cyber Radar Sweep */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-4 flex items-center justify-between gap-3">
                            <div>
                                <div className="text-[9px] opacity-60 uppercase tracking-widest mb-1 flex items-center gap-1">
                                    <Radar size={11} /> THREAT_RADAR
                                </div>
                                <div className="text-sm font-black text-[#00ff41]">SECTOR_CLEAR</div>
                                <div className="text-[9px] opacity-55 mt-1">
                                    SWEEP: 360° // 0_ANOMALIES
                                </div>
                            </div>
                            <div className="relative w-16 h-16 shrink-0">
                                <svg viewBox="0 0 80 80" className="w-full h-full">
                                    <circle cx="40" cy="40" r="36" fill="none" stroke="#00ff41" strokeOpacity="0.25" strokeWidth="1" />
                                    <circle cx="40" cy="40" r="24" fill="none" stroke="#00ff41" strokeOpacity="0.2" strokeWidth="1" />
                                    <circle cx="40" cy="40" r="12" fill="none" stroke="#00ff41" strokeOpacity="0.2" strokeWidth="1" />
                                    <line x1="40" y1="4" x2="40" y2="76" stroke="#00ff41" strokeOpacity="0.15" />
                                    <line x1="4" y1="40" x2="76" y2="40" stroke="#00ff41" strokeOpacity="0.15" />
                                    <motion.line
                                        x1="40"
                                        y1="40"
                                        x2="40"
                                        y2="4"
                                        stroke="#00ff41"
                                        strokeWidth="1.5"
                                        style={{ transformOrigin: '40px 40px' }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                                    />
                                    <circle cx="54" cy="26" r="2" fill="#00ff41" className="animate-ping" />
                                </svg>
                            </div>
                        </div>

                        {/* CPU & RAM Monitors */}
                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                            <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                                <div className="flex items-center justify-between text-[9px] opacity-60 mb-1.5 uppercase tracking-wider">
                                    <span>CPU_LOAD</span>
                                    <Cpu size={11} />
                                </div>
                                <div className="text-2xl font-black mb-2">{cpuUsage}%</div>
                                <div className="w-full bg-[#00ff41]/20 h-1.5 overflow-hidden">
                                    <motion.div
                                        className="bg-[#00ff41] h-full"
                                        animate={{ width: `${cpuUsage}%` }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                                <div className="mt-1.5 text-[8px] opacity-45">CORES: 8 | THREADS: 16</div>
                            </div>

                            <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                                <div className="text-[9px] opacity-60 mb-1.5 uppercase tracking-wider">RAM_ALLOC</div>
                                <div className="text-2xl font-black mb-2">{ramUsage}%</div>
                                <div className="w-full bg-[#00ff41]/20 h-1.5 overflow-hidden">
                                    <motion.div
                                        className="bg-[#00ff41] h-full"
                                        animate={{ width: `${ramUsage}%` }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                                <div className="mt-1.5 text-[8px] opacity-45">
                                    64GB ECC // FREE: {Math.floor(64 * (100 - ramUsage) / 100)}GB
                                </div>
                            </div>
                        </div>

                        {/* Network Activity Graph */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                            <div className="flex items-center justify-between text-[9px] opacity-60 mb-1.5 uppercase tracking-wider">
                                <span>NETWORK_UPLINK</span>
                                <Wifi size={11} />
                            </div>
                            <div className="text-2xl font-black mb-2.5">
                                {networkSpeed}<span className="text-xs ml-1">Mbps</span>
                            </div>
                            <div className="space-y-1">
                                {networkBars.map((row, i) => (
                                    <div key={i} className="flex items-end gap-[2px] h-3">
                                        {row.map((h, j) => (
                                            <div
                                                key={j}
                                                className="flex-1 bg-[#00ff41]/40 transition-all duration-300"
                                                style={{ height: `${h}%` }}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Connection Info */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                            <div className="text-[9px] opacity-60 mb-2.5 uppercase tracking-wider">CONNECTION_NODE</div>
                            <div className="space-y-1.5 text-[10px]">
                                <div className="flex justify-between">
                                    <span className="opacity-50">LOCAL_IP:</span>
                                    <span className="text-[#00ff41]">192.168.1.{localIpOctet}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="opacity-50">PORT:</span>
                                    <span>8443/TLS</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="opacity-50">LATENCY:</span>
                                    <span className="text-[#00ff41]">{latency}ms</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="opacity-50">PACKETS:</span>
                                    <span>{packets.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Security Status */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                            <div className="flex items-center justify-between text-[9px] opacity-60 mb-2.5 uppercase tracking-wider">
                                <span>SEC_MATRIX</span>
                                <ShieldCheck size={11} />
                            </div>
                            <div className="space-y-1.5 text-[10px]">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                                    <span>FIREWALL: STRICT_ACTIVE</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                                    <span>TUNNEL: TOR / VPN_LOCK</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                                    <span>CIPHER: AES-256-GCM</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-red-400">INTRUSION: 0_EVENTS</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            {/* In-Page Preview Portal (Hacker Overlay) */}
            <AnimatePresence>
                {previewFile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-8 bg-black/90 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.92, y: 16 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.92, y: 16 }}
                            className="relative w-full max-w-5xl max-h-[90vh] bg-black border-2 border-[#00ff41] shadow-[0_0_80px_rgba(0,255,65,0.2)] flex flex-col"
                        >
                            {/* Preview Header */}
                            <div className="flex items-center justify-between p-3 sm:p-4 border-b border-[#00ff41]/30 bg-[#00ff41]/5">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-2 h-2 bg-red-500 animate-pulse shrink-0"></div>
                                    <h3 className="text-xs sm:text-sm font-black uppercase tracking-widest truncate">
                                        DECRYPTING: {previewFile.name}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setPreviewFile(null)}
                                    className="p-1.5 sm:p-2 hover:bg-[#00ff41] hover:text-black transition-all border border-[#00ff41]/30 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Content Area - Data Display */}
                            <div className="flex-1 overflow-auto bg-black p-4 sm:p-6 relative">
                                <div className="relative z-10 max-w-4xl mx-auto">
                                    {previewFile.fileName === 'cnic_front.jpg' && (
                                        <div className="border border-[#00ff41]/30 bg-black/80 p-4 sm:p-6 space-y-4">
                                            <h3 className="text-base sm:text-lg font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2">CNIC_FRONT_DATA</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                                                <div><span className="opacity-50">NAME:</span> <span className="font-bold">{personalData.identity.cnic.fullName}</span></div>
                                                <div><span className="opacity-50">FATHER_NAME:</span> <span className="font-bold">{personalData.identity.cnic.fatherName}</span></div>
                                                <div><span className="opacity-50">CNIC_NO:</span> <span className="font-bold">{personalData.identity.cnic.cnicNumber}</span></div>
                                                <div><span className="opacity-50">DOB:</span> <span className="font-bold">{personalData.identity.cnic.dateOfBirth}</span></div>
                                                <div><span className="opacity-50">ISSUE_DATE:</span> <span className="font-bold">{personalData.identity.cnic.dateOfIssue}</span></div>
                                                <div><span className="opacity-50">EXPIRY:</span> <span className="font-bold">{personalData.identity.cnic.expiryDate}</span></div>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'cnic_back.jpg' && (
                                        <div className="border border-[#00ff41]/30 bg-black/80 p-4 sm:p-6 space-y-4">
                                            <h3 className="text-base sm:text-lg font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2">CNIC_BACK_DATA</h3>
                                            <div className="text-xs sm:text-sm">
                                                <span className="opacity-50">ADDRESS:</span>
                                                <p className="font-bold mt-2">{personalData.identity.cnic.address}</p>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'domicile.jpg' && (
                                        <div className="border border-[#00ff41]/30 bg-black/80 p-4 sm:p-6 space-y-4">
                                            <h3 className="text-base sm:text-lg font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2">DOMICILE_CERTIFICATE</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                                                <div><span className="opacity-50">NAME:</span> <span className="font-bold">{personalData.identity.domicile.name}</span></div>
                                                <div><span className="opacity-50">FATHER_NAME:</span> <span className="font-bold">{personalData.identity.domicile.fatherName}</span></div>
                                                <div><span className="opacity-50">DISTRICT:</span> <span className="font-bold">{personalData.identity.domicile.district}</span></div>
                                                <div><span className="opacity-50">ISSUE_DATE:</span> <span className="font-bold">{personalData.identity.domicile.dateOfIssue}</span></div>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'matric_marksheet.jpg' && (
                                        <div className="border-2 border-[#00ff41]/40 bg-black/90 p-4 sm:p-8 space-y-6 max-w-3xl mx-auto">
                                            <div className="text-center border-b-2 border-[#00ff41]/30 pb-4">
                                                <h3 className="text-lg sm:text-2xl font-black text-[#00ff41] mb-2">SECONDARY SCHOOL CERTIFICATE</h3>
                                                <p className="text-xs opacity-60">MATRIC EXAMINATION MARKSHEET</p>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">NAME</span>
                                                    <span className="font-bold">{personalData.education.matricMarksheet.studentName}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">ROLL NUMBER</span>
                                                    <span className="font-bold">{personalData.education.matricMarksheet.rollNumber}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">BOARD</span>
                                                    <span className="font-bold">{personalData.education.matricMarksheet.board}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">YEAR</span>
                                                    <span className="font-bold">{personalData.education.matricMarksheet.year}</span>
                                                </div>
                                            </div>
                                            <div className="border border-[#00ff41]/30 overflow-x-auto">
                                                <table className="w-full text-xs sm:text-sm">
                                                    <thead>
                                                        <tr className="bg-[#00ff41]/10 border-b-2 border-[#00ff41]/30">
                                                            <th className="text-left py-2.5 px-3 font-black">SUBJECT</th>
                                                            <th className="text-center py-2.5 px-3 font-black">MAX</th>
                                                            <th className="text-center py-2.5 px-3 font-black">OBTAINED</th>
                                                            <th className="text-center py-2.5 px-3 font-black">GRADE</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {personalData.education.matricMarksheet.subjects.map((sub: any, i: number) => (
                                                            <tr key={i} className="border-b border-[#00ff41]/10 hover:bg-[#00ff41]/5">
                                                                <td className="py-2.5 px-3">{sub.name}</td>
                                                                <td className="text-center py-2.5 px-3 opacity-70">{sub.totalMarks}</td>
                                                                <td className="text-center py-2.5 px-3 font-bold">{sub.obtainedMarks}</td>
                                                                <td className="text-center py-2.5 px-3">
                                                                    <span className="px-2 py-0.5 bg-[#00ff41]/20 text-[#00ff41] font-bold">{sub.grade}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-[#00ff41]/30">
                                                <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20">
                                                    <span className="text-[10px] opacity-50 block mb-1">TOTAL</span>
                                                    <span className="text-base sm:text-xl font-black">{personalData.education.matricMarksheet.totalMarks}</span>
                                                </div>
                                                <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20">
                                                    <span className="text-[10px] opacity-50 block mb-1">PERCENT</span>
                                                    <span className="text-base sm:text-xl font-black text-[#00ff41]">{personalData.education.matricMarksheet.percentage}</span>
                                                </div>
                                                <div className="text-center p-3 bg-[#00ff41]/10 border-2 border-[#00ff41]/40">
                                                    <span className="text-[10px] opacity-50 block mb-1">GRADE</span>
                                                    <span className="text-lg sm:text-2xl font-black text-[#00ff41]">{personalData.education.matricMarksheet.grade}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'fsc_marksheet.jpg' && (
                                        <div className="border-2 border-[#00ff41]/40 bg-black/90 p-4 sm:p-8 space-y-6 max-w-3xl mx-auto">
                                            <div className="text-center border-b-2 border-[#00ff41]/30 pb-4">
                                                <h3 className="text-lg sm:text-2xl font-black text-[#00ff41] mb-2">HIGHER SECONDARY SCHOOL CERTIFICATE</h3>
                                                <p className="text-xs opacity-60">FSC EXAMINATION MARKSHEET</p>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">NAME</span>
                                                    <span className="font-bold">{personalData.education.fscMarksheet.studentName}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">ROLL NUMBER</span>
                                                    <span className="font-bold">{personalData.education.fscMarksheet.rollNumber}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">BOARD</span>
                                                    <span className="font-bold">{personalData.education.fscMarksheet.board}</span>
                                                </div>
                                                <div className="border-l-2 border-[#00ff41]/30 pl-3">
                                                    <span className="text-xs opacity-50 block">GROUP</span>
                                                    <span className="font-bold">{personalData.education.fscMarksheet.group}</span>
                                                </div>
                                            </div>
                                            <div className="border border-[#00ff41]/30 overflow-x-auto">
                                                <table className="w-full text-xs sm:text-sm">
                                                    <thead>
                                                        <tr className="bg-[#00ff41]/10 border-b-2 border-[#00ff41]/30">
                                                            <th className="text-left py-2.5 px-3 font-black">SUBJECT</th>
                                                            <th className="text-center py-2.5 px-3 font-black">MAX</th>
                                                            <th className="text-center py-2.5 px-3 font-black">OBTAINED</th>
                                                            <th className="text-center py-2.5 px-3 font-black">GRADE</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {personalData.education.fscMarksheet.subjects.map((sub: any, i: number) => (
                                                            <tr key={i} className="border-b border-[#00ff41]/10 hover:bg-[#00ff41]/5">
                                                                <td className="py-2.5 px-3">{sub.name}</td>
                                                                <td className="text-center py-2.5 px-3 opacity-70">{sub.totalMarks}</td>
                                                                <td className="text-center py-2.5 px-3 font-bold">{sub.obtainedMarks}</td>
                                                                <td className="text-center py-2.5 px-3">
                                                                    <span className="px-2 py-0.5 bg-[#00ff41]/20 text-[#00ff41] font-bold">{sub.grade}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-[#00ff41]/30">
                                                <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20">
                                                    <span className="text-[10px] opacity-50 block mb-1">TOTAL</span>
                                                    <span className="text-base sm:text-xl font-black">{personalData.education.fscMarksheet.totalMarks}</span>
                                                </div>
                                                <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20">
                                                    <span className="text-[10px] opacity-50 block mb-1">PERCENT</span>
                                                    <span className="text-base sm:text-xl font-black text-[#00ff41]">{personalData.education.fscMarksheet.percentage}</span>
                                                </div>
                                                <div className="text-center p-3 bg-[#00ff41]/10 border-2 border-[#00ff41]/40">
                                                    <span className="text-[10px] opacity-50 block mb-1">GRADE</span>
                                                    <span className="text-lg sm:text-2xl font-black text-[#00ff41]">{personalData.education.fscMarksheet.grade}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'adcs_degree.jpg' && (
                                        <div className="border border-[#00ff41]/30 bg-black/80 p-4 sm:p-6 space-y-4">
                                            <h3 className="text-base sm:text-lg font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2">ADCS_DEGREE</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                                                <div><span className="opacity-50">NAME:</span> <span className="font-bold">{personalData.education.adcs.studentName}</span></div>
                                                <div><span className="opacity-50">REG_NO:</span> <span className="font-bold">{personalData.education.adcs.registrationNumber}</span></div>
                                                <div><span className="opacity-50">PROGRAM:</span> <span className="font-bold">{personalData.education.adcs.program}</span></div>
                                                <div><span className="opacity-50">CGPA:</span> <span className="font-bold text-[#00ff41]">{personalData.education.adcs.cgpa}</span></div>
                                                <div><span className="opacity-50">INSTITUTION:</span> <span className="font-bold">{personalData.education.adcs.institution}</span></div>
                                                <div><span className="opacity-50">YEAR:</span> <span className="font-bold">{personalData.education.adcs.year}</span></div>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'matric_degree.jpg' && (
                                        <div className="border-2 border-[#00ff41]/40 bg-black/90 p-5 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
                                            <div className="border-b-2 border-[#00ff41]/30 pb-4">
                                                <h3 className="text-xl sm:text-3xl font-black text-[#00ff41] mb-2">DEGREE CERTIFICATE</h3>
                                                <p className="text-xs opacity-60">SECONDARY SCHOOL CERTIFICATE</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">This is to certify that</p>
                                                <p className="text-xl sm:text-2xl font-black text-[#00ff41]">{personalData.education.matricDegree.studentName}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">Son/Daughter of</p>
                                                <p className="text-lg font-bold">{personalData.education.matricDegree.fatherName}</p>
                                            </div>
                                            <p className="text-sm font-bold">{personalData.education.matricDegree.examination}</p>
                                            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#00ff41]/20">
                                                <div><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.matricDegree.rollNumber}</span></div>
                                                <div><span className="text-xs opacity-50 block">YEAR</span><span className="font-bold">{personalData.education.matricDegree.year}</span></div>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">GRADE OBTAINED</p>
                                                <p className="text-2xl sm:text-3xl font-black text-[#00ff41]">{personalData.education.matricDegree.grade}</p>
                                            </div>
                                            <div className="text-xs opacity-40">
                                                <p>{personalData.education.matricDegree.board}</p>
                                                <p className="mt-1">Issued: {personalData.education.matricDegree.dateOfIssue}</p>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'fsc_degree.jpg' && (
                                        <div className="border-2 border-[#00ff41]/40 bg-black/90 p-5 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
                                            <div className="border-b-2 border-[#00ff41]/30 pb-4">
                                                <h3 className="text-xl sm:text-3xl font-black text-[#00ff41] mb-2">DEGREE CERTIFICATE</h3>
                                                <p className="text-xs opacity-60">HIGHER SECONDARY SCHOOL CERTIFICATE</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">This is to certify that</p>
                                                <p className="text-xl sm:text-2xl font-black text-[#00ff41]">{personalData.education.fscDegree.studentName}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">Son/Daughter of</p>
                                                <p className="text-lg font-bold">{personalData.education.fscDegree.fatherName}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{personalData.education.fscDegree.examination}</p>
                                                <p className="text-xs opacity-70 mt-1">Group: {personalData.education.fscDegree.group}</p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#00ff41]/20">
                                                <div><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.fscDegree.rollNumber}</span></div>
                                                <div><span className="text-xs opacity-50 block">YEAR</span><span className="font-bold">{personalData.education.fscDegree.year}</span></div>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-50 mb-1">GRADE OBTAINED</p>
                                                <p className="text-2xl sm:text-3xl font-black text-[#00ff41]">{personalData.education.fscDegree.grade}</p>
                                            </div>
                                            <div className="text-xs opacity-40">
                                                <p>{personalData.education.fscDegree.board}</p>
                                                <p className="mt-1">Issued: {personalData.education.fscDegree.dateOfIssue}</p>
                                            </div>
                                        </div>
                                    )}

                                    {previewFile.fileName === 'APScharacterCertificate.jpg' && (
                                        <div className="border border-[#00ff41]/30 bg-black/80 p-4 sm:p-6 space-y-4">
                                            <h3 className="text-base sm:text-lg font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2">CHARACTER_CERTIFICATE</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                                                <div><span className="opacity-50">NAME:</span> <span className="font-bold">{personalData.education.apsCharacter.studentName}</span></div>
                                                <div><span className="opacity-50">FATHER_NAME:</span> <span className="font-bold">{personalData.education.apsCharacter.fatherName}</span></div>
                                                <div className="sm:col-span-2"><span className="opacity-50">SCHOOL:</span> <span className="font-bold">{personalData.education.apsCharacter.school}</span></div>
                                                <div><span className="opacity-50">LOCATION:</span> <span className="font-bold">{personalData.education.apsCharacter.location}</span></div>
                                                <div><span className="opacity-50">PERIOD:</span> <span className="font-bold">{personalData.education.apsCharacter.period}</span></div>
                                                <div><span className="opacity-50">CONDUCT:</span> <span className="font-bold text-[#00ff41]">{personalData.education.apsCharacter.conduct}</span></div>
                                                <div><span className="opacity-50">CHARACTER:</span> <span className="font-bold text-[#00ff41]">{personalData.education.apsCharacter.character}</span></div>
                                                <div><span className="opacity-50">PRINCIPAL:</span> <span className="font-bold">{personalData.education.apsCharacter.principalName}</span></div>
                                                <div><span className="opacity-50">ISSUE_DATE:</span> <span className="font-bold">{personalData.education.apsCharacter.dateOfIssue}</span></div>
                                            </div>
                                        </div>
                                    )}

                                    {['kiuAdmissionFeeSlip.jpg', 'kiuAdmissionSlipChalan.jpg', '70tyBikeDoc.jpg'].includes(previewFile.fileName) && (
                                        <div className="flex items-center justify-center p-2 sm:p-4">
                                            <img
                                                src={`/api/vault/files/${previewFile.fileName}`}
                                                alt={previewFile.name}
                                                className="max-w-full max-h-[75vh] object-contain border border-[#00ff41]/25 shadow-[0_0_30px_rgba(0,255,65,0.12)]"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Footer Info */}
                            <div className="p-2.5 border-t border-[#00ff41]/30 bg-black text-[10px] text-[#00ff41]/70 flex justify-between">
                                <span>STATUS: DECRYPTED</span>
                                <span>AES-256-GCM // VERIFIED</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global Frame */}
            <div className="fixed inset-0 pointer-events-none border border-[#00ff41]/20 z-[999]"></div>
        </div>
    );
}
