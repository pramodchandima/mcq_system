import { store } from './core/Store.js';
import { AppHeader } from './components/Header.js';
import { ConfirmModal } from './components/ConfirmModal.js';
import { Sidebar } from './components/Sidebar.js';
import { LandingScreen } from './components/LandingScreen.js';
import { QuizRenderer } from './components/QuizRenderer.js';
import { ResultScreen } from './components/ResultScreen.js';
// Subjects List
export const subjects = [
    /* Hidden subjects: RAD and WAD
    {
        id: 'rad',
        code: 'RAD',
        title: 'Rapid Application Development',
        subtitle: 'RAD (Rapid Application Development)',
        description: 'Master core concepts of Rapid Application Development, SDLC models, Requirements, OOAD, Architecture, and UI Design.',
        icon: '⚡',
        badgeColor: '#ec4899',
        bgGradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.15), rgba(168, 85, 247, 0.15))'
    },
    {
        id: 'wad',
        code: 'WAD',
        title: 'Web Application Development',
        subtitle: 'WAD (Web Application Development)',
        description: 'Master modern Web Application Development technologies, HTML5, CSS3, JavaScript, APIs, and Web Frameworks.',
        icon: '🌐',
        badgeColor: '#3b82f6',
        bgGradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(14, 165, 233, 0.15))'
    },
    */
    {
        id: 'adbms',
        code: 'ADBMS',
        title: 'Advanced Database Management Systems',
        subtitle: 'CST 327–2 ADBMS',
        description: 'Master Advanced Database Management Systems concepts including Disk Storage, File Structures, Hashing, and Indexing.',
        icon: '🗄️',
        badgeColor: '#8b5cf6',
        bgGradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.15))'
    },
    {
        id: 'mad',
        code: 'MAD',
        title: 'Mobile Application Development',
        subtitle: 'MAD (Mobile Application Development)',
        description: 'Master Mobile Application Development concepts, native apps, cross-platform frameworks, and mobile UI/UX.',
        icon: '📱',
        badgeColor: '#10b981',
        bgGradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15))'
    },
    {
        id: 'dns',
        code: 'DNS',
        title: 'Data and Network Security',
        subtitle: 'DNS (Data and Network Security)',
        description: 'Master core concepts of data protection, network security protocols, cryptography, and risk management.',
        icon: '🛡️',
        badgeColor: '#f59e0b',
        bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))'
    }
];

// Aggregate quiz sets with dynamic question loaders
export const quizSets = [
    {
        id: 'set-adbms-l1',
        subjectId: 'adbms',
        title: 'ADBMS - L1: Disk Storage, File Structures & Hashing (Part A)',
        description: 'Storage Hierarchy, Magnetic Disks, File Organizations, Disk Addressing, Access Timing & Magnetic Tapes',
        questionCount: 23,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l1
    },
    {
        id: 'set-adbms-l1-b',
        subjectId: 'adbms',
        title: 'ADBMS - L1: Disk Storage, File Structures & Hashing (Part B)',
        description: 'Buffering, Concurrency vs Parallelism, Record Types, Fixed/Variable-Length Records & Record Blocking',
        questionCount: 16,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l1_b
    },
    {
        id: 'set-adbms-l1-c',
        subjectId: 'adbms',
        title: 'ADBMS - L1: Disk Storage, File Structures & Hashing (Part C)',
        description: 'Spanned/Unspanned Records, Block Allocation, File Headers, Heap/Sorted Files, Hashing & RAID',
        questionCount: 28,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l1_c
    },
    {
        id: 'set-adbms-l2-a',
        subjectId: 'adbms',
        title: 'ADBMS - L2: Indexing Structures for Files (Part A)',
        description: 'Indexes, Single-Level Ordered Indexes, Primary Indexes (Block Anchors) & Clustering Indexes',
        questionCount: 12,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l2_a
    },
    {
        id: 'set-adbms-l2-b',
        subjectId: 'adbms',
        title: 'ADBMS - L2: Indexing Structures for Files (Part B)',
        description: 'Secondary Indexes, Dense vs Sparse Indexing, Multilevel Indexes, Search Trees & B-Trees',
        questionCount: 18,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l2_b
    },
    {
        id: 'set-adbms-l2-c',
        subjectId: 'adbms',
        title: 'ADBMS - L2: Indexing Structures for Files (Part C)',
        description: 'B-Tree Insertion/Deletion (Order 3, 4, 5), Left/Right Bias & B+ Trees',
        questionCount: 10,
        fetchQuestions: async () => (await import('./data/adbms_questions.js')).questions_adbms_l2_c
    },
    {
        id: 'set-dns-topic-1',
        subjectId: 'dns',
        title: 'DNS - Topic 1: Data and Network Security',
        description: 'Comprehensive review of Topic 1 foundations, security goals, threats, attacks, risk, controls, and STRIDE',
        questionCount: 78,
        fetchQuestions: async () => {
            const { questions_dns_topic1 } = await import('./data/dns_questions.js');
            return questions_dns_topic1.map(question => {
                const options = question.options.map((text, index) => ({
                    text,
                    isCorrect: index === question.correctAnswerIndex
                }));

                for (let index = options.length - 1; index > 0; index--) {
                    const randomIndex = Math.floor(Math.random() * (index + 1));
                    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
                }

                return {
                    ...question,
                    options: options.map(option => option.text),
                    correctAnswerIndex: options.findIndex(option => option.isCorrect)
                };
            });
        }
    },
    {
        id: 'set-dns-topic-2',
        subjectId: 'dns',
        title: 'DNS - Topic 2: Cryptography Fundamentals',
        description: 'Comprehensive review of cryptographic goals, algorithms, AES, RSA, Diffie–Hellman, key management, and TLS',
        questionCount: 76,
        fetchQuestions: async () => {
            const { questions_dns_topic2 } = await import('./data/dns_crypto_questions.js');
            return questions_dns_topic2.map(question => {
                const options = question.options.map((text, index) => ({
                    text,
                    isCorrect: index === question.correctAnswerIndex
                }));

                for (let index = options.length - 1; index > 0; index--) {
                    const randomIndex = Math.floor(Math.random() * (index + 1));
                    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
                }

                return {
                    ...question,
                    options: options.map(option => option.text),
                    correctAnswerIndex: options.findIndex(option => option.isCorrect)
                };
            });
        }
    },
    {
        id: 'set-dns-topic-3',
        subjectId: 'dns',
        title: 'DNS - Topic 3: ECC, Digital Signatures & PKI',
        description: 'Comprehensive review of elliptic-curve cryptography, signatures, certificates, PKI, and HTTPS/TLS',
        questionCount: 68,
        fetchQuestions: async () => {
            const { questions_dns_topic3 } = await import('./data/dns_pki_questions.js');
            return questions_dns_topic3.map(question => {
                const options = question.options.map((text, index) => ({
                    text,
                    isCorrect: index === question.correctAnswerIndex
                }));

                for (let index = options.length - 1; index > 0; index--) {
                    const randomIndex = Math.floor(Math.random() * (index + 1));
                    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
                }

                return {
                    ...question,
                    options: options.map(option => option.text),
                    correctAnswerIndex: options.findIndex(option => option.isCorrect)
                };
            });
        }
    },
    {
        id: 'set-dns-practice',
        subjectId: 'dns',
        title: 'DNS - Security & Cryptography Practice Quiz',
        description: '20 mixed practice questions on security objectives, risk, controls, cryptography, and PKI',
        questionCount: 20,
        fetchQuestions: async () => {
            const { questions_dns_practice } = await import('./data/dns_practice_questions.js');
            return questions_dns_practice.map(question => {
                const correctIndices = question.correctAnswerIndices ?? [question.correctAnswerIndex];
                const options = question.options.map((text, index) => ({
                    text,
                    isCorrect: correctIndices.includes(index)
                }));

                for (let index = options.length - 1; index > 0; index--) {
                    const randomIndex = Math.floor(Math.random() * (index + 1));
                    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
                }

                return {
                    ...question,
                    options: options.map(option => option.text),
                    correctAnswerIndex: options.findIndex(option => option.isCorrect),
                    correctAnswerIndices: options.flatMap((option, index) => option.isCorrect ? [index] : [])
                };
            });
        }
    },
    {
        id: 'set-dns-written-practice',
        subjectId: 'dns',
        title: 'DNS - Written Answer Practice',
        description: 'Six practice questions on RSA, Diffie–Hellman, risk assessment, and the CIA triad',
        questionCount: 6,
        fetchQuestions: async () => (await import('./data/dns_written_practice_questions.js')).questions_dns_written_practice
    },
    {
        id: 'set-dns-topic1-written-practice',
        subjectId: 'dns',
        title: 'DNS - Topic 1 Written Answer Practice',
        description: 'Written practice based on Topic 1: data life cycle, CIA, threats, risk, controls, and incident response',
        questionCount: 12,
        fetchQuestions: async () => (await import('./data/dns_topic1_written_questions.js')).questions_dns_topic1_written
    },
    {
        id: 'set-rad-l1',
        subjectId: 'rad',
        title: 'RAD - L1: Introduction',
        description: 'Introduction to Rapid Application Development',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL1
    },
    {
        id: 'set-rad-l2',
        subjectId: 'rad',
        title: 'RAD - L2: SDLC',
        description: 'Software Development Life Cycle',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL2
    },
    {
        id: 'set-rad-l3',
        subjectId: 'rad',
        title: 'RAD - L3: Requirements',
        description: 'Requirements Engineering',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL3
    },
    {
        id: 'set-rad-l3-part2',
        subjectId: 'rad',
        title: 'RAD - L3: Req Eng Part 2',
        description: 'Requirements Elicitation & Analysis',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL32
    },
    {
        id: 'set-rad-l4',
        subjectId: 'rad',
        title: 'RAD - L4: Analysis & Design',
        description: 'System Analysis and Design Concepts',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL4
    },
    {
        id: 'set-rad-l4-part2',
        subjectId: 'rad',
        title: 'RAD - L4: OOAD',
        description: 'Object-Oriented Analysis and Design',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL41
    },
    {
        id: 'set-rad-l5',
        subjectId: 'rad',
        title: 'RAD - L5: Architecture',
        description: 'Software Architecture and Design Patterns',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsL5
    },
    {
        id: 'set-rad-l6',
        subjectId: 'rad',
        title: 'RAD - L6: User Interface',
        description: 'UI Design Principles and Best Practices',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/questions.js')).questions
    },
    {
        id: 'set-rad-mid-2023',
        subjectId: 'rad',
        title: 'RAD - Mid Quiz 2023',
        description: 'Rapid Application Development Mid Examination Quiz 2023 (RAD Concepts, Process, Swing & JDBC)',
        questionCount: 28,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsMid2023
    },
    {
        id: 'set-rad-mid-2024-cst',
        subjectId: 'rad',
        title: 'RAD - Mid Quiz 2024 (CST)',
        description: 'Rapid Application Development Mid Examination Quiz 2024 CST (Swing, Servlets, JSP, JDBC, Internationalization & Security)',
        questionCount: 18,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsMid2024Cst
    },
    {
        id: 'set-rad-mid-2024-iit',
        subjectId: 'rad',
        title: 'RAD - Mid Quiz 2024 (IIT)',
        description: 'Rapid Application Development Mid Examination Quiz 2024 IIT (Swing JTable, JDBC, JSP, Unit Testing, i18n & Member Login Form)',
        questionCount: 18,
        fetchQuestions: async () => (await import('./data/questions.js')).questionsMid2024Iit
    },
    {
        id: 'set-wad-l1',
        subjectId: 'wad',
        title: 'WAD - L1: Server-Side Scripting',
        description: 'Introduction to Server-side Scripting & PHP Fundamentals',
        questionCount: 33,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l1
    },
    {
        id: 'set-wad-l2',
        subjectId: 'wad',
        title: 'WAD - L2: My First Web Application',
        description: 'HTML Forms, GET/POST Methods, Input Validation, Sanitization, Query Strings & File Handling',
        questionCount: 34,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l2
    },
    {
        id: 'set-wad-l3',
        subjectId: 'wad',
        title: 'WAD - L3: Object-Oriented PHP',
        description: 'OOP Principles, Classes, Encapsulation, Inheritance, Interfaces, Abstract Classes, Polymorphism, Namespaces & Composer',
        questionCount: 34,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l3
    },
    {
        id: 'set-wad-l4',
        subjectId: 'wad',
        title: 'WAD - L4: Working with Databases',
        description: 'PDO Architecture, DSN Connections, exec() vs query(), ResultSets, Fetching Styles, Prepared Statements & Error Handling',
        questionCount: 34,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l4
    },
    {
        id: 'set-wad-l5',
        subjectId: 'wad',
        title: 'WAD - L5: Personalizing Web Content',
        description: 'Personalization Concepts, User Authentication, Password Hashing/Verify, Session Lifecycle, Cookies & Remember Me Feature',
        questionCount: 34,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l5
    },
    {
        id: 'set-wad-l6',
        subjectId: 'wad',
        title: 'WAD - L6: Web Services',
        description: 'Web Services Architecture, SOAP vs REST vs GraphQL, Statelessness, HTTP Verbs (GET/POST/PUT/DELETE), cURL & API Security',
        questionCount: 34,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_l6
    },
    {
        id: 'set-wad-2024',
        subjectId: 'wad',
        title: 'WAD - Quiz 2024',
        description: 'Web Application Development Quiz 2024 (PHP, Sessions, REST, Files, Databases)',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_2024
    },
    {
        id: 'set-wad-iit-2023',
        subjectId: 'wad',
        title: 'WAD - Quiz IIT 2023',
        description: 'Web Application Development Quiz IIT 2023 Practice Set',
        questionCount: 25,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_iit_2023
    },
    {
        id: 'set-wad-web-services',
        subjectId: 'wad',
        title: 'WAD - Web Services & Security',
        description: 'WAD Web Services Previous Year Questions (Security, RESTful APIs, PHP Web Services)',
        questionCount: 13,
        fetchQuestions: async () => (await import('./data/wad_questions.js')).questions_wad_web_services
    }
];

class App {
    constructor() {
        this.currentViewInstance = null;
        this.init();
    }

    init() {
        // Initialize permanent components
        new AppHeader('header-container', quizSets);
        new ConfirmModal('modal-container');
        
        const sidebar = new Sidebar('sidebar-container', quizSets);
        sidebar.mount();

        // Subscribe to view changes
        store.subscribe((state) => this.handleViewChange(state));
        
        // Initial render
        this.handleViewChange(store.getState());
    }

    handleViewChange(state) {
        const view = state.view;
        
        // If view didn't change, do nothing at the App router level
        if (this.currentViewName === view) return;
        this.currentViewName = view;

        // Unmount current view
        if (this.currentViewInstance && typeof this.currentViewInstance.unmount === 'function') {
            this.currentViewInstance.unmount();
        }

        // Mount new view
        switch (view) {
            case 'landing':
                this.currentViewInstance = new LandingScreen('main-content-area', quizSets, subjects);
                break;
            case 'quiz':
                this.currentViewInstance = new QuizRenderer('main-content-area', quizSets);
                break;
            case 'result':
                this.currentViewInstance = new ResultScreen('main-content-area', quizSets);
                break;
        }

        if (this.currentViewInstance && typeof this.currentViewInstance.mount === 'function') {
            this.currentViewInstance.mount();
        }
    }
}

// Bootstrap app
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
