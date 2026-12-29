'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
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
    ShieldAlert,
    Wifi,
    Cpu,
    Radar,
    Crosshair,
    Zap,
    Skull,
    Lock,
    Radio,
    Flame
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

const ATTACK_VECTORS = [
    { id: 'SYN_FLOOD', label: 'SYN_FLOOD_L4', port: '443', rate: '48.2 Gbps' },
    { id: 'SQL_INJECT', label: 'SQL_INJECTION_UNION', port: '3306', rate: '12.4k req/s' },
    { id: 'SSH_BRUTE', label: 'SSH_HYDRA_BRUTE', port: '22', rate: '8.9k keys/s' },
    { id: 'ZERO_DAY', label: '0DAY_RCE_OVERFLOW', port: '8080', rate: 'SHELL_SPAWN' },
    { id: 'ARP_SPOOF', label: 'ARP_MITM_POISON', port: 'ANY', rate: '100% INTERCEPT' },
    { id: 'WAF_BYPASS', label: 'CLOUD_WAF_BYPASS', port: '443', rate: 'STEALTH_X9' },
];

const HEX_MEMORY_LINES = [
    '0x0040: 48 65 6C 6C 6F 20 52 6F  6F 74 21 00 90 90 FF A3  |Hello Root!.....|',
    '0x0050: 7F 45 4C 46 02 01 01 00  55 48 89 E5 48 83 EC 10  |.ELF....UH..H...|',
    '0x0060: EB 1F 5E 89 76 08 31 C0  88 46 07 89 46 0C B0 0B  |..^.v.1..F..F...|',
    '0x0070: 89 F3 8D 4E 08 8D 56 0C  CD 80 31 DB 89 D8 40 CD  |...N..V...1...@.|',
    '0x0080: E8 DC FF FF FF 2F 62 69  6E 2F 73 68 00 41 41 41  |...../bin/sh.AAA|',
    '0x0090: DE AD BE EF CA FE BA BE  00 FF 13 37 42 42 42 42  |...........7BBBB|',
];

export default function VaultDashboard() {
    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [previewFile, setPreviewFile] = useState<PrivateFile | null>(null);
    const [showKillModal, setShowKillModal] = useState(false);
    const [portalReady, setPortalReady] = useState(false);
    const [booting, setBooting] = useState(true);
    const [bootLines, setBootLines] = useState<string[]>([]);

    // Attacking Controls State
    const [targetHost, setTargetHost] = useState('192.168.10.42');
    const [selectedVector, setSelectedVector] = useState(ATTACK_VECTORS[0]);
    const [attackRunning, setAttackRunning] = useState(false);
    const [attackProgress, setAttackProgress] = useState(0);
    const [attackLogs, setAttackLogs] = useState<string[]>([
        '[C2] PHANTOM_ARSENAL READY // SELECT_VECTOR & TARGET',
    ]);
    const [toggles, setToggles] = useState({
        torProxy: true,
        macSpoof: true,
        stealthMode: true,
        autoExfil: false,
        dnsCrypt: true,
        killSwitch: false,
    });

    // Live Telemetry State
    const [zuluTime, setZuluTime] = useState('00:00:00 UTC');
    const [cpuUsage, setCpuUsage] = useState(44);
    const [ramUsage, setRamUsage] = useState(63);
    const [networkSpeed, setNetworkSpeed] = useState(820);
    const [packets, setPackets] = useState(84920);
    const [latency, setLatency] = useState(11);
    const [localIpOctet, setLocalIpOctet] = useState(108);
    const [systemLogs, setSystemLogs] = useState<string[]>([
        '[INIT] C2_KERNEL_MOUNTED: /dev/nvme0n1p1',
        '[AUTH] CLEARANCE_LEVEL_5: ROOT_VERIFIED',
    ]);
    const [hexOffset, setHexOffset] = useState(0);
    const [networkBars, setNetworkBars] = useState<number[][]>(() =>
        Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 24 }, (_, c) => 30 + ((r * 17 + c * 23) % 70))
        )
    );

    // Interactive Hacker CLI State
    const [cliInput, setCliInput] = useState('');
    const [cliHistory, setCliHistory] = useState<string[]>([
        'PHANTOM_C2 v9.2 [TTY1] :: TYPE "help" OR "attack" TO EXECUTE',
    ]);
    const cliEndRef = useRef<HTMLDivElement>(null);
    const attackLogEndRef = useRef<HTMLDivElement>(null);

    // Portal mount & body scroll lock for centered modals
    useEffect(() => {
        setPortalReady(true);
    }, []);

    useEffect(() => {
        if (!showKillModal && !previewFile) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [showKillModal, previewFile]);

    // Boot Sequence Effect
    useEffect(() => {
        const sequence = [
            'INITIALIZING_PHANTOM_C2_KERNEL v9.2...',
            'ROUTING_TRAFFIC: TOR -> SOCKS5 -> NODE_0x05 [OK]',
            'LOADING_RED_TEAM_MODULES: SYN_FLOOD, SQLi, 0DAY_RCE [OK]',
            'MOUNTING_ENCRYPTED_VAULT: AES-256-GCM [ESTABLISHED]',
            'ACCESS_GRANTED_LEVEL_5 // OPERATOR_ONLINE',
        ];

        let delay = 0;
        const timers: ReturnType<typeof setTimeout>[] = [];
        sequence.forEach((line, i) => {
            const t = setTimeout(() => {
                setBootLines((prev) => [...prev, line]);
                if (i === sequence.length - 1) {
                    const doneTimer = setTimeout(() => setBooting(false), 450);
                    timers.push(doneTimer);
                }
            }, delay);
            timers.push(t);
            delay += 150 + i * 25;
        });

        return () => timers.forEach(clearTimeout);
    }, []);

    // Live Zulu Clock & Telemetry
    useEffect(() => {
        if (booting) return;

        const updateClock = () => {
            setZuluTime(new Date().toISOString().substring(11, 19) + ' UTC');
        };
        updateClock();

        const clockInt = setInterval(updateClock, 1000);
        const telemetryInt = setInterval(() => {
            setCpuUsage(attackRunning ? Math.floor(Math.random() * 22 + 72) : Math.floor(Math.random() * 30 + 34));
            setRamUsage(Math.floor(Math.random() * 22 + 54));
            setNetworkSpeed(attackRunning ? Math.floor(Math.random() * 900 + 2400) : Math.floor(Math.random() * 450 + 520));
            setPackets((p) => p + Math.floor(Math.random() * (attackRunning ? 4500 : 140) + 30));
            setLatency(Math.floor(Math.random() * 12 + 8));
            setLocalIpOctet(Math.floor(Math.random() * 200 + 20));
            setHexOffset((o) => (o + 1) % HEX_MEMORY_LINES.length);
            setNetworkBars(
                Array.from({ length: 5 }, () =>
                    Array.from({ length: 24 }, () =>
                        Math.floor(Math.random() * (attackRunning ? 95 : 75) + (attackRunning ? 25 : 15))
                    )
                )
            );
        }, 1400);

        const logMessages = [
            '[NET] Intercepted TLS handshake: 185.220.101.4:443',
            '[SEC] MAC address rotated -> 00:1A:2B:3C:4D:5E',
            '[C2] Beacon heartbeat received from NODE_0x05',
            '[WAF] Signature evasion hash updated: 0x9F4A',
            '[SYS] Memory buffer sanitized // 0 leaks',
            '[TOR] Circuit rebuilt via 3 encrypted relays',
        ];
        const logInt = setInterval(() => {
            const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
            const ts = new Date().toLocaleTimeString();
            setSystemLogs((prev) => [...prev.slice(-5), `[${ts}] ${msg}`]);
        }, 2500);

        return () => {
            clearInterval(clockInt);
            clearInterval(telemetryInt);
            clearInterval(logInt);
        };
    }, [booting, attackRunning]);

    // Attack Execution Loop
    useEffect(() => {
        if (!attackRunning) return;

        const payloadSteps = [
            `[INIT] Locking target ${targetHost}:${selectedVector.port} via ${selectedVector.id}`,
            `[PROXY] Spoofing origin -> ${toggles.torProxy ? 'TOR_EXIT_185.220.x.x' : 'DIRECT_NODE'}`,
            `[PAYLOAD] Injecting shellcode 0x90 0x90 0xEB 0x1F...`,
            `[BYPASS] Probing firewall ruleset // WAF evasion active`,
            `[FLOOD] Dispatching ${selectedVector.rate} burst packets...`,
            `[EXEC] Port ${selectedVector.port} buffer overflow detected!`,
            `[SHELL] Remote handle acquired -> uid=0(root) gid=0(root)`,
            `[DONE] Target ${targetHost} compromised // Exfil channel ready`,
        ];

        const interval = setInterval(() => {
            setAttackProgress((prev) => {
                const next = prev + 14;
                const stepIdx = Math.min(Math.floor((next / 100) * payloadSteps.length), payloadSteps.length - 1);
                setAttackLogs((logs) => {
                    const line = payloadSteps[stepIdx];
                    if (logs[logs.length - 1] === line) return logs;
                    return [...logs.slice(-7), line];
                });

                if (next >= 100) {
                    setAttackRunning(false);
                    return 100;
                }
                return next;
            });
        }, 550);

        return () => clearInterval(interval);
    }, [attackRunning, targetHost, selectedVector, toggles.torProxy]);

    useEffect(() => {
        cliEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [cliHistory]);

    useEffect(() => {
        attackLogEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [attackLogs]);

    const handleLaunchAttack = () => {
        if (attackRunning) {
            setAttackRunning(false);
            setAttackLogs((prev) => [...prev.slice(-7), `[ABORT] Operator killed ${selectedVector.id} payload!`]);
            return;
        }
        setAttackProgress(4);
        setAttackLogs([`[ARMED] Launching ${selectedVector.id} -> ${targetHost}:${selectedVector.port}...`]);
        setAttackRunning(true);
    };

    const toggleSetting = (key: keyof typeof toggles) => {
        setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleLogout = async () => {
        await fetch('/api/vault/auth', { method: 'DELETE' });
        router.push('/');
    };

    const runCliCommand = (rawCmd: string) => {
        const trimmed = rawCmd.trim();
        if (!trimmed) return;

        const parts = trimmed.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const arg = parts.slice(1).join(' ');

        const appendLines = (lines: string[]) => {
            setCliHistory((prev) => [...prev.slice(-16), `$ ${trimmed}`, ...lines]);
        };

        if (cmd === 'clear' || cmd === 'cls') {
            setCliHistory(['[TTY1] BUFFER_CLEARED']);
            return;
        }
        if (cmd === 'help') {
            appendLines([
                'PHANTOM_C2 COMMANDS:',
                '  attack          -> launch active exploit payload',
                '  ls              -> list encrypted vault entries',
                '  open <id|name>  -> decrypt & view entry (e.g. open 1)',
                '  filter <drive>  -> switch mounted drive',
                '  scan            -> run subnet & port reconnaissance',
                '  status          -> print C2 telemetry & proxy chain',
                '  clear / exit    -> clear shell or terminate session',
            ]);
            return;
        }
        if (cmd === 'attack' || cmd === 'exploit') {
            handleLaunchAttack();
            appendLines([`[C2] Triggered ${selectedVector.id} against ${targetHost}`]);
            return;
        }
        if (cmd === 'ls' || cmd === 'dir') {
            const list = filteredFiles.map((f) => `  [0x${f.id.padStart(4, '0')}] ${f.name.toUpperCase()} (${f.size})`);
            appendLines(list.length ? list : ['  (0 entries in current filter)']);
            return;
        }
        if (cmd === 'status' || cmd === 'whoami') {
            appendLines([
                `OPERATOR: root_admin | CLEARANCE: LEVEL_5`,
                `TARGET: ${targetHost}:${selectedVector.port} | VECTOR: ${selectedVector.id}`,
                `CPU: ${cpuUsage}% | RAM: ${ramUsage}% | UPLINK: ${networkSpeed}Mbps`,
            ]);
            return;
        }
        if (cmd === 'scan') {
            appendLines([
                `[NMAP] Scanning ${targetHost}/24...`,
                `  22/tcp   OPEN  ssh     OpenSSH 9.3`,
                `  443/tcp  OPEN  https   TLSv1.3 AES-256-GCM`,
                `  3306/tcp FILTERED mysql`,
            ]);
            return;
        }
        if (cmd === 'filter' || cmd === 'cd') {
            const matched = categories.find((c) => c.toLowerCase() === arg.toLowerCase().replace('/', ''));
            if (matched) {
                setActiveCategory(matched);
                appendLines([`[MOUNT] Active drive -> /${matched.toUpperCase()}`]);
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
                appendLines([`[EXEC] Decrypted view mounted: ${target.name.toUpperCase()}`]);
            } else {
                appendLines([`[ERR] Entry "${arg}" not found.`]);
            }
            return;
        }
        if (cmd === 'exit' || cmd === 'logout') {
            appendLines(['[SYS] Terminating C2 session...']);
            handleLogout();
            return;
        }
        appendLines([`[ERR] Unknown command "${cmd}". Type "help".`]);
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
                content = `CNIC FRONT SIDE DATA\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nNAME: ${personalData.identity.cnic.fullName}\nFATHER NAME: ${personalData.identity.cnic.fatherName}\nCNIC NUMBER: ${personalData.identity.cnic.cnicNumber}\nDATE OF BIRTH: ${personalData.identity.cnic.dateOfBirth}\nDATE OF ISSUE: ${personalData.identity.cnic.dateOfIssue}\nEXPIRY DATE: ${personalData.identity.cnic.expiryDate}`;
            } else if (fileName === 'cnic_back.jpg') {
                downloadFileName = 'CNIC_Back_Data.txt';
                content = `CNIC BACK SIDE DATA\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nADDRESS:\n${personalData.identity.cnic.address}`;
            } else if (fileName === 'domicile.jpg') {
                downloadFileName = 'Domicile_Certificate.txt';
                content = `DOMICILE CERTIFICATE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nNAME: ${personalData.identity.domicile.name}\nFATHER NAME: ${personalData.identity.domicile.fatherName}\nDISTRICT: ${personalData.identity.domicile.district}\nDATE OF ISSUE: ${personalData.identity.domicile.dateOfIssue}`;
            } else if (fileName === 'matric_marksheet.jpg') {
                downloadFileName = 'Matric_Marksheet.txt';
                const subjects = personalData.education.matricMarksheet.subjects
                    .map(s => `${s.name.padEnd(25)} ${s.totalMarks}  ${s.obtainedMarks}  ${s.grade}`)
                    .join('\n');
                content = `SECONDARY SCHOOL CERTIFICATE - MARKSHEET\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nSTUDENT NAME: ${personalData.education.matricMarksheet.studentName}\nFATHER NAME: ${personalData.education.matricMarksheet.fatherName}\nROLL NUMBER: ${personalData.education.matricMarksheet.rollNumber}\nBOARD: ${personalData.education.matricMarksheet.board}\nYEAR: ${personalData.education.matricMarksheet.year}\n\nSUBJECT WISE MARKS:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n${'Subject'.padEnd(25)} Max  Obt  Grade\n${subjects}\n\nTOTAL MARKS: ${personalData.education.matricMarksheet.totalMarks}\nPERCENTAGE: ${personalData.education.matricMarksheet.percentage}\nGRADE: ${personalData.education.matricMarksheet.grade}`;
            } else if (fileName === 'matric_degree.jpg') {
                downloadFileName = 'Matric_Degree.txt';
                content = `DEGREE CERTIFICATE\nSECONDARY SCHOOL CERTIFICATE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nThis is to certify that:\n${personalData.education.matricDegree.studentName}\n\nSon/Daughter of: ${personalData.education.matricDegree.fatherName}\n\nHas passed the ${personalData.education.matricDegree.examination}\n\nROLL NUMBER: ${personalData.education.matricDegree.rollNumber}\nYEAR: ${personalData.education.matricDegree.year}\n\nGRADE OBTAINED: ${personalData.education.matricDegree.grade}\n\n${personalData.education.matricDegree.board}\nIssued: ${personalData.education.matricDegree.dateOfIssue}`;
            } else if (fileName === 'fsc_marksheet.jpg') {
                downloadFileName = 'FSc_Marksheet.txt';
                const subjects = personalData.education.fscMarksheet.subjects
                    .map(s => `${s.name.padEnd(25)} ${s.totalMarks}  ${s.obtainedMarks}  ${s.grade}`)
                    .join('\n');
                content = `HIGHER SECONDARY SCHOOL CERTIFICATE - MARKSHEET\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nSTUDENT NAME: ${personalData.education.fscMarksheet.studentName}\nFATHER NAME: ${personalData.education.fscMarksheet.fatherName}\nROLL NUMBER: ${personalData.education.fscMarksheet.rollNumber}\nBOARD: ${personalData.education.fscMarksheet.board}\nGROUP: ${personalData.education.fscMarksheet.group}\nYEAR: ${personalData.education.fscMarksheet.year}\n\nSUBJECT WISE MARKS:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n${'Subject'.padEnd(25)} Max  Obt  Grade\n${subjects}\n\nTOTAL MARKS: ${personalData.education.fscMarksheet.totalMarks}\nPERCENTAGE: ${personalData.education.fscMarksheet.percentage}\nGRADE: ${personalData.education.fscMarksheet.grade}`;
            } else if (fileName === 'fsc_degree.jpg') {
                downloadFileName = 'FSc_Degree.txt';
                content = `DEGREE CERTIFICATE\nHIGHER SECONDARY SCHOOL CERTIFICATE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nThis is to certify that:\n${personalData.education.fscDegree.studentName}\n\nSon/Daughter of: ${personalData.education.fscDegree.fatherName}\n\nHas passed the ${personalData.education.fscDegree.examination}\nGroup: ${personalData.education.fscDegree.group}\n\nROLL NUMBER: ${personalData.education.fscDegree.rollNumber}\nYEAR: ${personalData.education.fscDegree.year}\n\nGRADE OBTAINED: ${personalData.education.fscDegree.grade}\n\n${personalData.education.fscDegree.board}\nIssued: ${personalData.education.fscDegree.dateOfIssue}`;
            } else if (fileName === 'adcs_degree.jpg') {
                downloadFileName = 'ADCS_Degree.txt';
                content = `ASSOCIATE DEGREE CERTIFICATE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nNAME: ${personalData.education.adcs.studentName}\nREGISTRATION NUMBER: ${personalData.education.adcs.registrationNumber}\nPROGRAM: ${personalData.education.adcs.program}\nINSTITUTION: ${personalData.education.adcs.institution}\nSESSION: ${personalData.education.adcs.session}\nMAJOR: ${personalData.education.adcs.major}\n\nCGPA: ${personalData.education.adcs.cgpa}\nYEAR: ${personalData.education.adcs.year}`;
            } else if (fileName === 'APScharacterCertificate.jpg') {
                downloadFileName = 'Character_Certificate.txt';
                content = `CHARACTER CERTIFICATE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nNAME: ${personalData.education.apsCharacter.studentName}\nFATHER NAME: ${personalData.education.apsCharacter.fatherName}\nSCHOOL: ${personalData.education.apsCharacter.school}\nLOCATION: ${personalData.education.apsCharacter.location}\n\nPERIOD OF STUDY: ${personalData.education.apsCharacter.period}\n\nCONDUCT: ${personalData.education.apsCharacter.conduct}\nCHARACTER: ${personalData.education.apsCharacter.character}\n\nPRINCIPAL: ${personalData.education.apsCharacter.principalName}\nDATE OF ISSUE: ${personalData.education.apsCharacter.dateOfIssue}`;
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

    const filteredFiles = vaultDocuments.filter((f) => {
        const matchesCategory = activeCategory === 'All' || f.category === activeCategory;
        const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (booting) {
        return (
            <div className="vault-root min-h-screen bg-black text-[#00ff41] pt-20 md:pt-28 px-4 sm:px-8 pb-20 flex flex-col justify-end">
                <div className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.06] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                {bootLines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs sm:text-sm md:text-base font-bold tracking-wider mb-1.5"
                    >
                        <span className="opacity-50 mr-2">[C2]</span>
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
        <div className="vault-root min-h-screen bg-[#020403] text-[#00ff41] pt-0 pb-24 lg:pb-10 selection:bg-[#00ff41] selection:text-black overflow-x-hidden relative">
            {/* CRT Scanline Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.04] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            {/* Cyber Grid Backdrop */}
            <div
                className="fixed inset-0 pointer-events-none z-0 opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(0, 255, 65, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 65, 0.08) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />

            {/* C2 Command Bar (In normal flow below fixed Navbar so it NEVER overlaps cards) */}
            <header className="border-y border-[#00ff41]/30 bg-black/95 relative z-20">
                <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <Skull size={18} className={attackRunning ? 'text-red-500 animate-pulse shrink-0' : 'text-[#00ff41] shrink-0'} />
                        <span className="text-xs sm:text-sm font-black tracking-[0.15em] uppercase truncate">
                            PHANTOM_C2 // RED-TEAM OPS v9.2
                        </span>
                        <span className={`hidden sm:inline-block px-2 py-0.5 text-[9px] font-bold border ${attackRunning
                            ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
                            : 'bg-[#00ff41]/10 border-[#00ff41]/35 text-[#00ff41]'
                            }`}>
                            {attackRunning ? 'ACTIVE_EXPLOIT' : 'STEALTH_ARMED'}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] sm:text-xs">
                        <span className="hidden md:inline-flex items-center gap-1.5 text-cyan-400">
                            <Radio size={12} className="animate-pulse" />
                            {zuluTime}
                        </span>
                        <button
                            onClick={() => setShowKillModal(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 border border-red-500/70 text-red-400 hover:bg-red-500 hover:text-black transition-all text-[10px] sm:text-xs font-black tracking-widest uppercase cursor-pointer"
                        >
                            <LogOut size={13} />
                            <span>[KILL_SESSION]</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 relative z-10 space-y-4">
                {/* Top C2 Telemetry Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className={`border p-3 bg-black/90 relative ${attackRunning ? 'border-red-500/60' : 'border-[#00ff41]/35'}`}>
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="flex items-center justify-between text-[9px] opacity-60 mb-1">
                            <span>C2_UPLINK_STATUS</span>
                            <span className={`w-2 h-2 rounded-full animate-pulse ${attackRunning ? 'bg-red-500' : 'bg-[#00ff41]'}`} />
                        </div>
                        <div className={`text-base sm:text-lg font-black ${attackRunning ? 'text-red-400' : 'text-[#00ff41]'}`}>
                            {attackRunning ? 'ENGAGED // TX' : 'ONLINE // TOR'}
                        </div>
                    </div>

                    <div className="border border-[#00ff41]/35 bg-black/90 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1">TARGET_LOCK</div>
                        <div className="text-base sm:text-lg font-black text-amber-400 truncate">
                            {targetHost}:{selectedVector.port}
                        </div>
                    </div>

                    <div className="border border-[#00ff41]/35 bg-black/90 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1">VAULT_PAYLOADS</div>
                        <div className="text-base sm:text-lg font-black">
                            {filteredFiles.length}/{vaultDocuments.length} MOUNTED
                        </div>
                    </div>

                    <div className="border border-[#00ff41]/35 bg-black/90 p-3 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]" />
                        <div className="text-[9px] opacity-60 mb-1">PACKETS_DISPATCHED</div>
                        <div className="text-base sm:text-lg font-black text-cyan-400">
                            {packets.toLocaleString()}
                        </div>
                    </div>
                </div>

                {/* HEAVY HACKER ATTACKING CONTROLS + TOPOLOGY MAP */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                    {/* Red-Team Attacking Arsenal */}
                    <section className={`xl:col-span-7 border bg-black/95 p-4 relative transition-colors ${attackRunning ? 'border-red-500/80 shadow-[0_0_30px_rgba(239,68,68,0.2)]' : 'border-red-500/35'
                        }`}>
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-red-500" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-red-500" />

                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-red-500/25">
                            <div className="flex items-center gap-2 text-red-400 font-black text-xs tracking-widest uppercase">
                                <Crosshair size={15} className={attackRunning ? 'animate-spin' : ''} />
                                <span>OFFENSIVE_ATTACK_CONTROLS // EXPLOIT_SUITE</span>
                            </div>
                            <span className="text-[10px] text-red-400/80">
                                RATE: {selectedVector.rate}
                            </span>
                        </div>

                        {/* Target Input + Launch Button */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 mb-3">
                            <div className="sm:col-span-7 flex items-center bg-black border border-red-500/40 px-2.5 py-2">
                                <span className="text-[10px] text-red-400 mr-2 shrink-0">TARGET://</span>
                                <input
                                    type="text"
                                    value={targetHost}
                                    onChange={(e) => setTargetHost(e.target.value)}
                                    className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none"
                                    placeholder="192.168.10.42"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={handleLaunchAttack}
                                className={`sm:col-span-5 py-2 px-3 font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer border ${attackRunning
                                    ? 'bg-amber-500 text-black border-amber-400 hover:bg-amber-400'
                                    : 'bg-red-600 text-white border-red-400 hover:bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                                    }`}
                            >
                                {attackRunning ? (
                                    <>
                                        <ShieldAlert size={14} />
                                        <span>[ ABORT_EXPLOIT ]</span>
                                    </>
                                ) : (
                                    <>
                                        <Flame size={14} />
                                        <span>[ LAUNCH_EXPLOIT ]</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Attack Vector Selector */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                            {ATTACK_VECTORS.map((vec) => {
                                const active = selectedVector.id === vec.id;
                                return (
                                    <button
                                        key={vec.id}
                                        type="button"
                                        onClick={() => setSelectedVector(vec)}
                                        className={`px-2.5 py-2 text-left border text-[10px] transition-all cursor-pointer ${active
                                            ? 'bg-red-500/20 border-red-400 text-red-300 font-bold shadow-[inset_3px_0_0_#ef4444]'
                                            : 'bg-black/60 border-[#00ff41]/20 text-[#00ff41]/60 hover:border-red-500/40 hover:text-red-300'
                                            }`}
                                    >
                                        <div className="truncate">{vec.label}</div>
                                        <div className="text-[8px] opacity-60 mt-0.5">PORT:{vec.port} // {vec.rate}</div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Exploit Progress Bar */}
                        <div className="mb-3">
                            <div className="flex justify-between text-[10px] mb-1">
                                <span className={attackRunning ? 'text-red-400 animate-pulse' : 'text-[#00ff41]/70'}>
                                    {attackRunning
                                        ? `INJECTING ${selectedVector.id}...`
                                        : attackProgress === 100
                                            ? 'EXPLOIT_COMPLETE // SHELL_ACQUIRED'
                                            : 'PAYLOAD_STANDBY'}
                                </span>
                                <span className="text-white font-bold">{attackProgress}%</span>
                            </div>
                            <div className="w-full h-2 bg-red-950/50 border border-red-500/30 overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-[#00ff41]"
                                    animate={{ width: `${attackProgress}%` }}
                                    transition={{ duration: 0.25 }}
                                />
                            </div>
                        </div>

                        {/* Live Exploit Log Output + Tactical Toggles */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                            <div className="md:col-span-7 bg-black border border-red-500/25 p-2.5 h-28 overflow-y-auto text-[10px] space-y-1">
                                {attackLogs.map((log, i) => (
                                    <div
                                        key={i}
                                        className={
                                            log.startsWith('[DONE]') || log.startsWith('[SHELL]')
                                                ? 'text-[#00ff41] font-bold'
                                                : log.startsWith('[ABORT]')
                                                    ? 'text-amber-400'
                                                    : 'text-red-400/90'
                                        }
                                    >
                                        {log}
                                    </div>
                                ))}
                                <div ref={attackLogEndRef} />
                            </div>

                            {/* 6 Tactical Countermeasure Switches */}
                            <div className="md:col-span-5 grid grid-cols-2 gap-1.5 text-[9px]">
                                {(
                                    [
                                        ['torProxy', 'TOR_CHAIN'],
                                        ['macSpoof', 'MAC_SPOOF'],
                                        ['stealthMode', 'STEALTH_X'],
                                        ['autoExfil', 'AUTO_EXFIL'],
                                        ['dnsCrypt', 'DNS_CRYPT'],
                                        ['killSwitch', 'KILL_SW'],
                                    ] as const
                                ).map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => toggleSetting(key)}
                                        className={`px-2 py-1.5 border flex items-center justify-between transition-all cursor-pointer ${toggles[key]
                                            ? 'border-[#00ff41]/60 bg-[#00ff41]/10 text-[#00ff41]'
                                            : 'border-white/10 bg-black text-gray-500 hover:border-red-500/40'
                                            }`}
                                    >
                                        <span>{label}</span>
                                        <span className="font-black">{toggles[key] ? 'ON' : 'OFF'}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Global Attack Topology & Hex Memory Dump */}
                    <section className="xl:col-span-5 border border-[#00ff41]/30 bg-black/95 p-4 flex flex-col justify-between gap-3 relative">
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00ff41]" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00ff41]" />

                        <div className="flex items-center justify-between border-b border-[#00ff41]/20 pb-2">
                            <span className="text-xs font-black tracking-widest flex items-center gap-2">
                                <Zap size={14} className="text-cyan-400" />
                                ATTACK_TOPOLOGY // HEX_SNIFFER
                            </span>
                            <span className="text-[9px] text-cyan-400">
                                {attackRunning ? 'PACKET_FLOOD_ACTIVE' : 'MONITORING_BUS'}
                            </span>
                        </div>

                        {/* Interactive SVG Cyber Topology Map */}
                        <div className="relative h-36 bg-[#030906] border border-[#00ff41]/20 overflow-hidden">
                            <svg viewBox="0 0 400 140" className="w-full h-full">
                                {/* Grid */}
                                <path d="M0 35 H400 M0 70 H400 M0 105 H400 M80 0 V140 M160 0 V140 M240 0 V140 M320 0 V140" stroke="#00ff41" strokeOpacity="0.08" />

                                {/* Attack Arcs */}
                                <motion.path
                                    d="M 55 70 Q 155 15 265 40"
                                    fill="none"
                                    stroke={attackRunning ? '#ef4444' : '#00ff41'}
                                    strokeWidth="1.5"
                                    strokeDasharray="5 4"
                                    animate={{ strokeDashoffset: [0, -36] }}
                                    transition={{ duration: attackRunning ? 0.6 : 2, repeat: Infinity, ease: 'linear' }}
                                />
                                <motion.path
                                    d="M 55 70 Q 190 120 340 65"
                                    fill="none"
                                    stroke={attackRunning ? '#f59e0b' : '#06b6d4'}
                                    strokeWidth="1.5"
                                    strokeDasharray="5 4"
                                    animate={{ strokeDashoffset: [0, -36] }}
                                    transition={{ duration: attackRunning ? 0.5 : 2.2, repeat: Infinity, ease: 'linear' }}
                                />
                                <motion.path
                                    d="M 55 70 Q 140 90 230 105"
                                    fill="none"
                                    stroke="#00ff41"
                                    strokeWidth="1.2"
                                    strokeDasharray="4 4"
                                    animate={{ strokeDashoffset: [0, -28] }}
                                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                                />

                                {/* Origin Node */}
                                <circle cx="55" cy="70" r="6" fill="#00ff41" />
                                <circle cx="55" cy="70" r="12" fill="none" stroke="#00ff41" opacity="0.5" />
                                <text x="20" y="96" fill="#00ff41" fontSize="8" fontWeight="bold">TOR_C2_ORIGIN</text>

                                {/* Target Nodes */}
                                <circle cx="265" cy="40" r="5" fill={attackRunning ? '#ef4444' : '#06b6d4'} />
                                <text x="240" y="27" fill="#06b6d4" fontSize="8">WAF_GATEWAY</text>

                                <circle cx="340" cy="65" r="6" fill={attackRunning ? '#ef4444' : '#f59e0b'} />
                                <text x="295" y="88" fill="#f59e0b" fontSize="8">{targetHost}</text>

                                <circle cx="230" cy="105" r="4.5" fill="#00ff41" />
                                <text x="195" y="124" fill="#00ff41" fontSize="8">VAULT_NODE_05</text>
                            </svg>
                        </div>

                        {/* Live Hex Memory Dump */}
                        <div className="bg-black border border-[#00ff41]/25 p-2.5 text-[9px] sm:text-[10px] space-y-1 overflow-hidden">
                            <div className="flex justify-between text-cyan-400/80 border-b border-[#00ff41]/15 pb-1 mb-1">
                                <span>LIVE_MEMORY_HEX_DUMP</span>
                                <span>OFFSET: 0x00{(hexOffset + 4) * 10}</span>
                            </div>
                            {[0, 1, 2, 3].map((i) => {
                                const line = HEX_MEMORY_LINES[(hexOffset + i) % HEX_MEMORY_LINES.length];
                                return (
                                    <div key={i} className="text-[#00ff41]/80 truncate">
                                        {line}
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </div>

                {/* LOWER WORKSPACE: DRIVES + INTERACTIVE SHELL & VAULT PAYLOADS + TELEMETRY */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-3 space-y-4">
                        {/* Search Node */}
                        <div className="relative group">
                            <div className="relative flex items-center bg-black border border-[#00ff41]/60">
                                <span className="pl-3 text-[#00ff41] opacity-70 text-xs">$</span>
                                <input
                                    type="text"
                                    placeholder="grep vault_entry..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent border-none py-2.5 px-2 text-xs focus:ring-0 text-[#00ff41] placeholder:text-[#00ff41]/35 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Mounted Drives */}
                        <div className="border border-[#00ff41]/25 bg-black/90 p-3">
                            <h3 className="text-[10px] font-black text-[#00ff41]/70 mb-2.5 border-b border-[#00ff41]/25 pb-1.5 tracking-widest">
                                [MOUNTED_DRIVES]
                            </h3>
                            <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-all border-l-2 cursor-pointer ${activeCategory === cat
                                            ? 'bg-[#00ff41]/15 text-[#00ff41] border-[#00ff41] font-bold'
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
                            <div className="flex items-center gap-2 mb-2 border-b border-[#00ff41]/20 pb-1.5">
                                <Activity size={12} className="text-[#00ff41]" />
                                <span className="text-[10px] font-black tracking-wider">KERNEL_INTERCEPT_LOGS</span>
                            </div>
                            <div className="space-y-1 text-[9px] h-28 overflow-hidden">
                                {systemLogs.map((log, i) => (
                                    <div key={i} className="text-[#00ff41]/75 truncate">
                                        {log}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Center Workspace: Interactive Root Shell + Vault Entries */}
                    <div className="lg:col-span-6 space-y-4">
                        {/* Interactive Root Shell */}
                        <div className="border border-[#00ff41]/45 bg-black/95">
                            <div className="flex items-center justify-between px-3 py-1.5 bg-[#00ff41]/10 border-b border-[#00ff41]/25 text-[10px]">
                                <span className="font-bold tracking-wider flex items-center gap-1.5">
                                    <Terminal size={12} /> ROOT_TERMINAL_SHELL
                                </span>
                                <div className="flex items-center gap-1">
                                    {['help', 'attack', 'ls', 'scan', 'clear'].map((cmd) => (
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
                            <div className="p-3 h-28 overflow-y-auto text-[11px] space-y-1 bg-black/80">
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
                                    root@c2:~$
                                </span>
                                <input
                                    type="text"
                                    value={cliInput}
                                    onChange={(e) => setCliInput(e.target.value)}
                                    placeholder='type "help", "attack", "open 1", "scan"...'
                                    className="w-full bg-transparent text-xs text-white placeholder:text-[#00ff41]/30 focus:outline-none"
                                />
                            </form>
                        </div>

                        {/* Vault Entries Header */}
                        <div className="flex items-center justify-between border-b border-[#00ff41]/25 pb-2">
                            <h3 className="text-xs font-black text-[#00ff41] uppercase tracking-[0.2em] flex items-center gap-2">
                                <Lock size={13} />
                                ENCRYPTED_VAULT_FILES: {filteredFiles.length}
                            </h3>
                            <span className="text-[10px] text-[#00ff41]/60">
                                /{activeCategory.toUpperCase()}
                            </span>
                        </div>

                        {/* Vault Entries List */}
                        <div className="grid grid-cols-1 gap-2.5">
                            {filteredFiles.map((file, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.03 }}
                                    key={file.id}
                                    className="group relative p-3 border border-[#00ff41]/25 bg-black/90 hover:bg-[#00ff41]/5 hover:border-[#00ff41] transition-all"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <div className="shrink-0 w-9 h-9 flex items-center justify-center border border-[#00ff41]/35 text-[#00ff41]">
                                                {file.type === 'pdf' ? <Database size={16} /> : <Eye size={16} />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                    <span className="text-[9px] bg-[#00ff41] text-black px-1.5 font-bold">
                                                        0x{file.id.padStart(4, '0')}
                                                    </span>
                                                    <span className="text-[9px] text-[#00ff41]/55 uppercase">
                                                        {file.category}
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
                                                onClick={() => setPreviewFile(file)}
                                                className="flex items-center gap-1 text-[10px] font-bold text-[#00ff41] hover:bg-[#00ff41] hover:text-black px-2.5 py-1 border border-[#00ff41]/70 transition-colors uppercase cursor-pointer"
                                            >
                                                <Eye size={11} />
                                                <span>[ EXECUTE ]</span>
                                            </button>
                                            <button
                                                onClick={() => handleDownload(file.fileName)}
                                                className="flex items-center gap-1 text-[10px] font-bold text-[#00ff41] hover:bg-[#00ff41] hover:text-black px-2.5 py-1 border border-[#00ff41]/70 transition-colors uppercase cursor-pointer"
                                            >
                                                <Download size={11} />
                                                <span>[ EXTRACT ]</span>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredFiles.length === 0 && (
                            <div className="text-center py-12 border border-dashed border-[#00ff41]/20 bg-black/60">
                                <Plus className="mx-auto text-[#00ff41]/30 mb-2 animate-pulse" size={36} />
                                <p className="text-[#00ff41]/60 text-xs uppercase tracking-widest">
                                    0_RECORDS_MATCHED
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar - Cyber Radar & System Telemetry */}
                    <aside className="lg:col-span-3 space-y-4">
                        {/* Cyber Radar Sweep */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5 flex items-center justify-between gap-3">
                            <div>
                                <div className="text-[9px] opacity-60 uppercase tracking-widest mb-1 flex items-center gap-1">
                                    <Radar size={11} /> THREAT_RADAR
                                </div>
                                <div className={`text-sm font-black ${attackRunning ? 'text-red-400' : 'text-[#00ff41]'}`}>
                                    {attackRunning ? 'TARGET_LOCKED' : 'SECTOR_CLEAR'}
                                </div>
                                <div className="text-[9px] opacity-55 mt-0.5">
                                    SWEEP: 360° // {attackRunning ? 'TX_BURST' : '0_ANOMALIES'}
                                </div>
                            </div>
                            <div className="relative w-14 h-14 shrink-0">
                                <svg viewBox="0 0 80 80" className="w-full h-full">
                                    <circle cx="40" cy="40" r="36" fill="none" stroke={attackRunning ? '#ef4444' : '#00ff41'} strokeOpacity="0.3" strokeWidth="1" />
                                    <circle cx="40" cy="40" r="22" fill="none" stroke={attackRunning ? '#ef4444' : '#00ff41'} strokeOpacity="0.2" strokeWidth="1" />
                                    <motion.line
                                        x1="40"
                                        y1="40"
                                        x2="40"
                                        y2="4"
                                        stroke={attackRunning ? '#ef4444' : '#00ff41'}
                                        strokeWidth="1.5"
                                        style={{ transformOrigin: '40px 40px' }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: attackRunning ? 1.2 : 3.5, repeat: Infinity, ease: 'linear' }}
                                    />
                                    <circle cx="54" cy="26" r="2.2" fill={attackRunning ? '#ef4444' : '#00ff41'} className="animate-ping" />
                                </svg>
                            </div>
                        </div>

                        {/* CPU & RAM */}
                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                            <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                                <div className="flex items-center justify-between text-[9px] opacity-60 mb-1 uppercase">
                                    <span>CPU_LOAD</span>
                                    <Cpu size={11} />
                                </div>
                                <div className="text-2xl font-black mb-2">{cpuUsage}%</div>
                                <div className="w-full bg-[#00ff41]/20 h-1.5 overflow-hidden">
                                    <motion.div
                                        className={cpuUsage > 75 ? 'bg-red-500 h-full' : 'bg-[#00ff41] h-full'}
                                        animate={{ width: `${cpuUsage}%` }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </div>
                            </div>

                            <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                                <div className="text-[9px] opacity-60 mb-1 uppercase">RAM_ALLOC</div>
                                <div className="text-2xl font-black mb-2">{ramUsage}%</div>
                                <div className="w-full bg-[#00ff41]/20 h-1.5 overflow-hidden">
                                    <motion.div
                                        className="bg-[#00ff41] h-full"
                                        animate={{ width: `${ramUsage}%` }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Network Uplink */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5">
                            <div className="flex items-center justify-between text-[9px] opacity-60 mb-1.5 uppercase">
                                <span>NETWORK_UPLINK</span>
                                <Wifi size={11} />
                            </div>
                            <div className="text-2xl font-black mb-2">
                                {networkSpeed}<span className="text-xs ml-1">Mbps</span>
                            </div>
                            <div className="space-y-1">
                                {networkBars.map((row, i) => (
                                    <div key={i} className="flex items-end gap-[2px] h-2.5">
                                        {row.map((h, j) => (
                                            <div
                                                key={j}
                                                className={`flex-1 transition-all duration-300 ${attackRunning ? 'bg-red-500/60' : 'bg-[#00ff41]/45'}`}
                                                style={{ height: `${h}%` }}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Connection Node */}
                        <div className="border border-[#00ff41]/30 bg-black/90 p-3.5 text-[10px] space-y-1.5">
                            <div className="text-[9px] opacity-60 mb-2 uppercase">NODE_TELEMETRY</div>
                            <div className="flex justify-between">
                                <span className="opacity-50">SPOOF_IP:</span>
                                <span>192.168.1.{localIpOctet}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="opacity-50">LATENCY:</span>
                                <span>{latency}ms</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="opacity-50">TOR_CHAIN:</span>
                                <span className={toggles.torProxy ? 'text-[#00ff41]' : 'text-red-400'}>
                                    {toggles.torProxy ? '3_HOPS_OK' : 'BYPASSED'}
                                </span>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            {/* In-Page Preview Portal (Portaled to document.body so it ALWAYS centers in viewport) */}
            {portalReady &&
                createPortal(
                    <AnimatePresence>
                        {previewFile && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setPreviewFile(null)}
                                className="vault-root fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-sm text-[#00ff41] font-mono"
                            >
                                <motion.div
                                    initial={{ scale: 0.92, y: 16 }}
                                    animate={{ scale: 1, y: 0 }}
                                    exit={{ scale: 0.92, y: 16 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="relative w-full max-w-4xl max-h-[88vh] bg-[#020604] border border-[#00ff41]/75 shadow-[0_0_80px_rgba(0,255,65,0.22)] flex flex-col text-[#00ff41] overflow-hidden"
                                >
                                    {/* Corner HUD Brackets */}
                                    <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00ff41] z-20 pointer-events-none" />
                                    <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00ff41] z-20 pointer-events-none" />
                                    <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00ff41] z-20 pointer-events-none" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00ff41] z-20 pointer-events-none" />

                                    {/* CRT Scanlines */}
                                    <div
                                        className="pointer-events-none absolute inset-0 z-10 opacity-[0.045]"
                                        style={{
                                            backgroundImage: 'repeating-linear-gradient(0deg, #00ff41 0px, #00ff41 1px, transparent 1px, transparent 3px)',
                                        }}
                                    />

                                    {/* Terminal Header Bar */}
                                    <div className="relative z-20 flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-[#00ff41]/30 bg-[#041109] shrink-0 gap-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
                                            <span className="text-[11px] sm:text-xs font-black tracking-wider truncate text-[#00ff41]">
                                                root@phantom-c2:~/decrypt --file=&quot;{previewFile.fileName}&quot;
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                onClick={() => handleDownload(previewFile.fileName)}
                                                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold border border-cyan-400/50 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all uppercase cursor-pointer"
                                            >
                                                <Download size={12} />
                                                <span>[ EXTRACT ]</span>
                                            </button>
                                            <button
                                                onClick={() => setPreviewFile(null)}
                                                className="p-1.5 text-[#00ff41] hover:bg-[#00ff41] hover:text-black transition-all border border-[#00ff41]/40 cursor-pointer"
                                                aria-label="Close preview"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Classification & Hash Telemetry Strip */}
                                    <div className="relative z-20 px-4 py-1.5 bg-black/95 border-b border-[#00ff41]/20 text-[9px] sm:text-[10px] flex flex-wrap items-center justify-between gap-2 shrink-0">
                                        <span className="text-red-400 font-bold tracking-widest">
                                            [TOP_SECRET // EYES_ONLY]
                                        </span>
                                        <span className="text-cyan-400/85">
                                            PAYLOAD_ID: 0x{previewFile.id.padStart(4, '0')} // {previewFile.size}
                                        </span>
                                        <span className="hidden sm:inline text-[#00ff41]/80">
                                            CRC32: 0x9F4A8E21 // VERIFIED
                                        </span>
                                    </div>

                                    <div className="flex-1 overflow-auto vault-scroll vault-dossier bg-[#020503] p-4 sm:p-6 relative text-[#00ff41]">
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
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">NAME</span><span className="font-bold">{personalData.education.matricMarksheet.studentName}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.matricMarksheet.rollNumber}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">BOARD</span><span className="font-bold">{personalData.education.matricMarksheet.board}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">YEAR</span><span className="font-bold">{personalData.education.matricMarksheet.year}</span></div>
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
                                                                        <td className="text-center py-2.5 px-3"><span className="px-2 py-0.5 bg-[#00ff41]/20 text-[#00ff41] font-bold">{sub.grade}</span></td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-[#00ff41]/30">
                                                        <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20"><span className="text-[10px] opacity-50 block mb-1">TOTAL</span><span className="text-base sm:text-xl font-black">{personalData.education.matricMarksheet.totalMarks}</span></div>
                                                        <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20"><span className="text-[10px] opacity-50 block mb-1">PERCENT</span><span className="text-base sm:text-xl font-black text-[#00ff41]">{personalData.education.matricMarksheet.percentage}</span></div>
                                                        <div className="text-center p-3 bg-[#00ff41]/10 border-2 border-[#00ff41]/40"><span className="text-[10px] opacity-50 block mb-1">GRADE</span><span className="text-lg sm:text-2xl font-black text-[#00ff41]">{personalData.education.matricMarksheet.grade}</span></div>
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
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">NAME</span><span className="font-bold">{personalData.education.fscMarksheet.studentName}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.fscMarksheet.rollNumber}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">BOARD</span><span className="font-bold">{personalData.education.fscMarksheet.board}</span></div>
                                                        <div className="border-l-2 border-[#00ff41]/30 pl-3"><span className="text-xs opacity-50 block">GROUP</span><span className="font-bold">{personalData.education.fscMarksheet.group}</span></div>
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
                                                                        <td className="text-center py-2.5 px-3"><span className="px-2 py-0.5 bg-[#00ff41]/20 text-[#00ff41] font-bold">{sub.grade}</span></td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-[#00ff41]/30">
                                                        <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20"><span className="text-[10px] opacity-50 block mb-1">TOTAL</span><span className="text-base sm:text-xl font-black">{personalData.education.fscMarksheet.totalMarks}</span></div>
                                                        <div className="text-center p-3 bg-[#00ff41]/5 border border-[#00ff41]/20"><span className="text-[10px] opacity-50 block mb-1">PERCENT</span><span className="text-base sm:text-xl font-black text-[#00ff41]">{personalData.education.fscMarksheet.percentage}</span></div>
                                                        <div className="text-center p-3 bg-[#00ff41]/10 border-2 border-[#00ff41]/40"><span className="text-[10px] opacity-50 block mb-1">GRADE</span><span className="text-lg sm:text-2xl font-black text-[#00ff41]">{personalData.education.fscMarksheet.grade}</span></div>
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
                                                    <div><p className="text-xs opacity-50 mb-1">This is to certify that</p><p className="text-xl sm:text-2xl font-black text-[#00ff41]">{personalData.education.matricDegree.studentName}</p></div>
                                                    <div><p className="text-xs opacity-50 mb-1">Son/Daughter of</p><p className="text-lg font-bold">{personalData.education.matricDegree.fatherName}</p></div>
                                                    <p className="text-sm font-bold">{personalData.education.matricDegree.examination}</p>
                                                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#00ff41]/20">
                                                        <div><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.matricDegree.rollNumber}</span></div>
                                                        <div><span className="text-xs opacity-50 block">YEAR</span><span className="font-bold">{personalData.education.matricDegree.year}</span></div>
                                                    </div>
                                                    <div><p className="text-xs opacity-50 mb-1">GRADE OBTAINED</p><p className="text-2xl sm:text-3xl font-black text-[#00ff41]">{personalData.education.matricDegree.grade}</p></div>
                                                    <div className="text-xs opacity-40"><p>{personalData.education.matricDegree.board}</p><p className="mt-1">Issued: {personalData.education.matricDegree.dateOfIssue}</p></div>
                                                </div>
                                            )}

                                            {previewFile.fileName === 'fsc_degree.jpg' && (
                                                <div className="border-2 border-[#00ff41]/40 bg-black/90 p-5 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
                                                    <div className="border-b-2 border-[#00ff41]/30 pb-4">
                                                        <h3 className="text-xl sm:text-3xl font-black text-[#00ff41] mb-2">DEGREE CERTIFICATE</h3>
                                                        <p className="text-xs opacity-60">HIGHER SECONDARY SCHOOL CERTIFICATE</p>
                                                    </div>
                                                    <div><p className="text-xs opacity-50 mb-1">This is to certify that</p><p className="text-xl sm:text-2xl font-black text-[#00ff41]">{personalData.education.fscDegree.studentName}</p></div>
                                                    <div><p className="text-xs opacity-50 mb-1">Son/Daughter of</p><p className="text-lg font-bold">{personalData.education.fscDegree.fatherName}</p></div>
                                                    <div><p className="text-sm font-bold">{personalData.education.fscDegree.examination}</p><p className="text-xs opacity-70 mt-1">Group: {personalData.education.fscDegree.group}</p></div>
                                                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#00ff41]/20">
                                                        <div><span className="text-xs opacity-50 block">ROLL NUMBER</span><span className="font-bold">{personalData.education.fscDegree.rollNumber}</span></div>
                                                        <div><span className="text-xs opacity-50 block">YEAR</span><span className="font-bold">{personalData.education.fscDegree.year}</span></div>
                                                    </div>
                                                    <div><p className="text-xs opacity-50 mb-1">GRADE OBTAINED</p><p className="text-2xl sm:text-3xl font-black text-[#00ff41]">{personalData.education.fscDegree.grade}</p></div>
                                                    <div className="text-xs opacity-40"><p>{personalData.education.fscDegree.board}</p><p className="mt-1">Issued: {personalData.education.fscDegree.dateOfIssue}</p></div>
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

                                    <div className="p-2.5 border-t border-[#00ff41]/30 bg-black text-[10px] text-[#00ff41]/70 flex justify-between shrink-0">
                                        <span>STATUS: DECRYPTED</span>
                                        <span>AES-256-GCM // VERIFIED</span>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}

            {/* Kill Session Confirmation Modal (Portaled to document.body so it ALWAYS centers in viewport) */}
            {portalReady &&
                createPortal(
                    <AnimatePresence>
                        {showKillModal && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setShowKillModal(false)}
                                className="vault-root fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
                            >
                                <motion.div
                                    initial={{ scale: 0.92, y: 10, opacity: 0 }}
                                    animate={{ scale: 1, y: 0, opacity: 1 }}
                                    exit={{ scale: 0.92, y: 10, opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                                    onClick={(e) => e.stopPropagation()}
                                    style={{ maxWidth: '420px', width: '100%' }}
                                    className="w-full max-w-[420px] max-h-[90vh] overflow-y-auto border border-red-500/60 bg-[#050203] rounded-xl shadow-[0_0_60px_rgba(239,68,68,0.3)] relative"
                                >
                                    {/* Subtle Red CRT Scanlines */}
                                    <div
                                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                                        style={{
                                            backgroundImage: 'repeating-linear-gradient(0deg, #ef4444 0px, #ef4444 1px, transparent 1px, transparent 3px)',
                                        }}
                                    />

                                    {/* Top Terminal Window Bar */}
                                    <div className="relative flex items-center justify-between px-4 py-2 bg-[#140406] border-b border-red-500/30 text-[10px] sm:text-xs">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
                                            <span className="text-red-400 font-bold tracking-wider truncate">
                                                root@phantom-c2:~/kill_session.sh
                                            </span>
                                        </div>
                                        <span className="px-2 py-0.5 rounded text-[9px] font-black tracking-widest bg-red-500/20 text-red-400 border border-red-500/50 shrink-0">
                                            CRITICAL_OVERRIDE
                                        </span>
                                    </div>

                                    {/* Telemetry Strip */}
                                    <div className="relative flex items-center justify-between px-4 py-1 bg-black/70 border-b border-red-500/15 text-[9px] sm:text-[10px] text-red-400/75">
                                        <span>MEM_WIPE: ARMED</span>
                                        <span>TRACE_ERASE: 100%</span>
                                        <span className="text-amber-400 font-bold">NODE: 0x05</span>
                                    </div>

                                    {/* Modal Body */}
                                    <div className="relative p-4 sm:p-5 text-center">
                                        {/* Sleek Hooded Cyber Hacker Mask with Red Eyes & Fire from Mouth */}
                                        <div className="mx-auto w-28 h-28 sm:w-32 sm:h-32 relative flex items-center justify-center mb-2.5 rounded-xl bg-black/90 border border-red-500/35 shadow-[0_0_30px_rgba(239,68,68,0.2)] overflow-hidden">
                                            <motion.svg
                                                viewBox="0 0 100 100"
                                                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                                            >
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="46"
                                                    fill="none"
                                                    stroke="#ef4444"
                                                    strokeWidth="1"
                                                    strokeDasharray="6 6"
                                                />
                                            </motion.svg>

                                            <svg viewBox="0 0 100 108" className="w-24 h-24 sm:w-28 sm:h-28 relative z-10 drop-shadow-[0_0_12px_rgba(239,68,68,0.75)]">
                                                {/* Jagged Hacker Hood */}
                                                <path
                                                    d="M50 6 L28 16 L15 38 L13 66 L23 88 L37 82 L50 93 L63 82 L77 88 L87 66 L85 38 L72 16 Z"
                                                    fill="#0d0305"
                                                    stroke="#ef4444"
                                                    strokeWidth="2"
                                                    strokeLinejoin="round"
                                                />
                                                {/* Inner Hood Shadow */}
                                                <path
                                                    d="M50 13 L32 22 L22 42 L21 64 L31 82 L50 89 L69 82 L79 64 L78 42 L68 22 Z"
                                                    fill="#040102"
                                                />
                                                {/* Cyber Skull Mask */}
                                                <path
                                                    d="M50 20 L33 27 L28 44 L31 64 L42 78 L50 82 L58 78 L69 64 L72 44 L67 27 Z"
                                                    fill="#160508"
                                                    stroke="#ef4444"
                                                    strokeWidth="1.6"
                                                />
                                                {/* Angry Brow */}
                                                <path d="M31 38 L43 42 M69 38 L57 42" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

                                                {/* Blazing Red Cyber Eyes */}
                                                <path d="M33 43 L46 46 L44 51 L34 49 Z" fill="#ff1a1a" />
                                                <path d="M67 43 L54 46 L56 51 L66 49 Z" fill="#ff1a1a" />
                                                <circle cx="40" cy="47" r="1.4" fill="#ffffff" />
                                                <circle cx="60" cy="47" r="1.4" fill="#ffffff" />

                                                {/* Dropped-Open Respirator Jaw */}
                                                <g transform="translate(0, 5)">
                                                    <path
                                                        d="M39 60 L61 60 L58 73 L50 77 L42 73 Z"
                                                        fill="#1a0305"
                                                        stroke="#ef4444"
                                                        strokeWidth="1.4"
                                                    />
                                                    <line x1="45" y1="62" x2="45" y2="71" stroke="#fca5a5" strokeWidth="1.3" />
                                                    <line x1="50" y1="61" x2="50" y2="73" stroke="#fca5a5" strokeWidth="1.3" />
                                                    <line x1="55" y1="62" x2="55" y2="71" stroke="#fca5a5" strokeWidth="1.3" />
                                                </g>

                                                {/* Animated Fire Erupting from Open Mouth */}
                                                <motion.g
                                                    animate={{ scaleY: [0.9, 1.16, 0.95], y: [0, -1.5, 1, 0] }}
                                                    transition={{ duration: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                                                    style={{ transformOrigin: '50px 66px' }}
                                                >
                                                    <path
                                                        d="M38 67 C34 80 39 94 50 105 C61 94 66 80 62 67 C58 73 54 69 50 64 C46 69 42 73 38 67 Z"
                                                        fill="#ef4444"
                                                        opacity="0.95"
                                                    />
                                                    <path
                                                        d="M42 69 C39 79 43 90 50 99 C57 90 61 79 58 69 C55 74 52 70 50 66 C48 70 45 74 42 69 Z"
                                                        fill="#f97316"
                                                    />
                                                    <path
                                                        d="M45 71 C44 79 46 86 50 93 C54 86 56 79 55 71 C53 74 51 72 50 69 C49 72 47 74 45 71 Z"
                                                        fill="#fde047"
                                                    />
                                                </motion.g>
                                            </svg>
                                        </div>

                                        <h3 className="text-sm sm:text-base font-black tracking-[0.15em] text-red-400 uppercase mb-1.5">
                                            TERMINATE C2 SESSION &amp; EXIT?
                                        </h3>
                                        <p className="text-[11px] sm:text-xs text-red-200/80 leading-relaxed mb-4 max-w-sm mx-auto">
                                            Confirm to purge root vault clearance, wipe active telemetry, and return to the portfolio.
                                        </p>

                                        <div className="flex flex-col sm:flex-row gap-2.5">
                                            <button
                                                onClick={() => setShowKillModal(false)}
                                                className="flex-1 px-4 py-2.5 rounded-lg border border-[#00ff41]/50 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/15 text-xs font-bold tracking-widest uppercase transition-all cursor-pointer"
                                            >
                                                [ ABORT // STAY ]
                                            </button>
                                            <button
                                                onClick={handleLogout}
                                                className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-black tracking-widest uppercase shadow-[0_0_20px_rgba(239,68,68,0.45)] transition-all cursor-pointer"
                                            >
                                                [ CONFIRM_KILL ]
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}

            {/* Global Frame */}
            <div className="fixed inset-0 pointer-events-none border border-[#00ff41]/20 z-[999]"></div>
        </div>
    );
}
