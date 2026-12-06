import { store } from '../core/Store.js';
import { adbmsL1NoteCSS, adbmsL1NoteHTML, adbmsL2NoteCSS, adbmsL2NoteHTML } from '../data/adbms_notes.js';
import { dnsTopic1NoteCSS, dnsTopic1NoteHTML, dnsTopic1NoteMobileCSS, dnsCryptoNoteCSS, dnsCryptoNoteHTML, dnsCryptoNoteMobileCSS, dnsPkiNoteCSS, dnsPkiNoteHTML, dnsPkiNoteMobileCSS } from '../data/dns_note.js';

export class LandingScreen {
    constructor(containerId, quizSets, subjects) {
        this.container = document.getElementById(containerId);
        this.quizSets = quizSets;
        this.subjects = subjects || [];
        this.selectedSubjectId = null; // null means "all subjects overview"
        this.activeSection = null; // Choose notes or quizzes after selecting a subject.
        this.activeNote = null;
        this.noteFontSize = 18;
        this.studyNotes = [
            {
                id: 'note-adbms-l1',
                subjectCode: 'ADBMS',
                title: 'Lesson 01: Disk Storage, File Structures & Hashing',
                description: 'Complete Sinhala + English study note with diagrams, memory aids, formulas, and self-test questions.',
                icon: '🗄️',
                badgeColor: '#8b5cf6',
                bgGradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.15))',
                css: adbmsL1NoteCSS,
                html: adbmsL1NoteHTML
            },
            {
                id: 'note-adbms-l2',
                subjectCode: 'ADBMS',
                title: 'Lesson 02: Indexing Structures for Files',
                description: 'Complete Sinhala + English study note covering Single-Level, Multilevel, B-Trees & B+ Trees.',
                icon: '🗂️',
                badgeColor: '#8b5cf6',
                bgGradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.15))',
                css: adbmsL2NoteCSS,
                html: adbmsL2NoteHTML
            },
            {
                id: 'note-dns-topic-1',
                subjectCode: 'DNS',
                subjectId: 'dns',
                title: 'Topic 1: Data and Network Security',
                description: 'Sinhala study note with English technical terms, diagrams, examples, and revision questions.',
                icon: '🛡️',
                badgeColor: '#f59e0b',
                bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))',
                css: dnsTopic1NoteCSS,
                mobileCSS: dnsTopic1NoteMobileCSS,
                html: dnsTopic1NoteHTML
            },
            {
                id: 'note-dns-topic-2',
                subjectCode: 'DNS',
                subjectId: 'dns',
                title: 'Topic 2: Cryptography Fundamentals',
                description: 'Sinhala study note on cryptography basics, encryption, AES modes, RSA, Diffie–Hellman, and revision questions.',
                icon: '🔐',
                badgeColor: '#f59e0b',
                bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))',
                css: dnsCryptoNoteCSS,
                mobileCSS: dnsCryptoNoteMobileCSS,
                html: dnsCryptoNoteHTML
            },
            {
                id: 'note-dns-topic-3',
                subjectCode: 'DNS',
                subjectId: 'dns',
                title: 'Topic 3: ECC, Digital Signatures & PKI',
                description: 'Sinhala study note on elliptic-curve cryptography, ECDH, signatures, certificates, PKI, and TLS.',
                icon: '🔐',
                badgeColor: '#f59e0b',
                bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))',
                css: dnsPkiNoteCSS,
                mobileCSS: dnsPkiNoteMobileCSS,
                html: dnsPkiNoteHTML
            }
        ];

        this.handleClick = this.handleClick.bind(this);
    }

    mount() {
        this.bindEvents();
        this.render();
        this.unsubscribe = store.subscribe(() => {
            if (store.getState().view === 'landing') {
                this.render();
            }
        });
    }

    unmount() {
        this.container.removeEventListener('click', this.handleClick);
        if (this.unsubscribe) this.unsubscribe();
        this.container.innerHTML = '';
    }

    bindEvents() {
        this.container.addEventListener('click', this.handleClick);
    }

    handleClick(e) {
        // Choose a subject resource section after opening a subject.
        const sectionBtn = e.target.closest('.section-tab-btn');
        if (sectionBtn) {
            const section = sectionBtn.dataset.section;
            if (section && ['quizzes', 'notes'].includes(section) && section !== this.activeSection) {
                this.activeSection = section;
                this.activeNote = null;
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        const subjectChoice = e.target.closest('.select-subject-btn');
        if (subjectChoice) {
            const subjectId = subjectChoice.dataset.subjectId;
            if (subjectId) {
                this.selectedSubjectId = subjectId;
                this.activeSection = 'notes';
                this.activeNote = null;
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        // Handle Back to Notes click
        const backNotesBtn = e.target.closest('.back-to-notes-btn');
        if (backNotesBtn) {
            this.activeNote = null;
            this.activeSection = 'notes';
            this.render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Handle Note Font Size controls
        const fontBtn = e.target.closest('.note-font-btn');
        if (fontBtn) {
            const action = fontBtn.dataset.fontAction;
            if (action === 'inc' && this.noteFontSize < 22) this.noteFontSize += 1;
            if (action === 'dec' && this.noteFontSize > 13) this.noteFontSize -= 1;
            if (action === 'reset') this.noteFontSize = 18;
            const host = this.container.querySelector('.note-shadow-host');
            if (host && host.shadowRoot) {
                const wrapper = host.shadowRoot.querySelector('.note-shadow-root');
                if (wrapper) wrapper.style.setProperty('--base-size', `${this.noteFontSize}px`);
            }
            const sizeLabel = this.container.querySelector('.note-font-size-label');
            if (sizeLabel) sizeLabel.textContent = `${this.noteFontSize}px`;
            return;
        }

        // Handle Open Note click
        const openNoteBtn = e.target.closest('.open-note-btn, .note-card');
        if (openNoteBtn && !e.target.closest('a')) {
            const noteId = openNoteBtn.dataset.noteId;
            const note = this.studyNotes.find(n => n.id === noteId);
            if (note) {
                this.activeNote = note;
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        // Handle Back button click
        const backBtn = e.target.closest('.back-to-subjects-btn');
        if (backBtn) {
            this.selectedSubjectId = null;
            this.activeSection = null;
            this.activeNote = null;
            this.render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Handle Subject card click
        const subjectCard = e.target.closest('.subject-card');
        if (subjectCard && !e.target.closest('.start-quiz-btn')) {
            const subjectId = subjectCard.dataset.subjectId;
            if (subjectId) {
                this.selectedSubjectId = subjectId;
                this.activeSection = 'notes';
                this.activeNote = null;
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
        }

        // Handle Start Quiz button click
        const quizBtn = e.target.closest('.start-quiz-btn');
        if (quizBtn) {
            const setId = quizBtn.dataset.setId;
            if (setId) {
                const originalText = quizBtn.textContent;
                quizBtn.textContent = 'Loading...';
                quizBtn.disabled = true;

                const activeSet = this.quizSets.find(s => s.id === setId);

                (async () => {
                    try {
                        if (activeSet && !activeSet.questions && typeof activeSet.fetchQuestions === 'function') {
                            activeSet.questions = await activeSet.fetchQuestions();
                        }
                        store.setState({ 
                            view: 'quiz', 
                            activeSetId: setId, 
                            currentIndex: 0 
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    } catch (err) {
                        console.error('Failed to load questions:', err);
                        quizBtn.textContent = originalText;
                        quizBtn.disabled = false;
                    }
                })();
            }
        }
    }

    renderSubjectOverview() {
        const subjectCardsHTML = this.subjects.map(subject => {
            const setNum = this.quizSets.filter(s => s.subjectId === subject.id).length;
            const noteNum = this.studyNotes.filter(note => note.subjectId === subject.id || note.subjectCode === subject.code).length;
            const badgeText = [setNum ? `${setNum} Quiz ${setNum === 1 ? 'Set' : 'Sets'}` : '', noteNum ? `${noteNum} Note${noteNum === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ') || 'Coming Soon';
            const isComingSoon = setNum === 0 && noteNum === 0;

            return `
                <div class="subject-card ${isComingSoon ? 'coming-soon' : ''}" data-subject-id="${subject.id}">
                    <div class="subject-card-header" style="background: ${subject.bgGradient}">
                        <div class="subject-card-icon">${subject.icon}</div>
                        <span class="subject-card-badge" style="background: ${subject.badgeColor}">${badgeText}</span>
                    </div>
                    <div class="subject-card-body">
                        <div class="subject-card-code">${subject.code}</div>
                        <h3 class="subject-card-title">${subject.title}</h3>
                        <p class="subject-card-desc">${subject.description}</p>
                    </div>
                    <div class="subject-card-footer">
                        <button class="btn ${isComingSoon ? 'btn-secondary' : 'btn-primary'} select-subject-btn" data-subject-id="${subject.id}">
                            ${isComingSoon ? 'View Subject Details' : 'Open Subject →'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="landing-header">
                <h2>Select a Subject</h2>
                <p>Choose a subject below to access its practice questions and modules.</p>
            </div>
            
            <div class="subject-cards-grid">
                ${subjectCardsHTML}
            </div>
        `;
    }

    renderSubjectDetail(subject) {
        const subjectQuizzes = this.quizSets.filter(s => s.subjectId === subject.id);
        const subjectNotes = this.studyNotes.filter(note => note.subjectId === subject.id || note.subjectCode === subject.code);
        let contentHTML = '';
        if (this.activeSection === 'notes' || this.activeSection === null) {
            contentHTML = subjectNotes.length ? this.renderNotesSection(subjectNotes) : `
                <div class="empty-subject-card"><div class="empty-icon">📖</div><h3>Study Notes Coming Soon</h3><p>Study notes for <strong>${subject.title}</strong> are being prepared.</p></div>
            `;
        } else if (subjectQuizzes.length > 0) {
            contentHTML = this.renderSubjectQuizList(subject);
        } else {
            contentHTML = `<div class="empty-subject-card"><div class="empty-icon">${subject.icon}</div><h3>Quizzes Coming Soon</h3><p>Practice question sets for <strong>${subject.title}</strong> are currently under preparation.</p></div>`;
        }

        return `
            <div class="subject-detail-header">
                <button class="btn btn-secondary btn-small back-to-subjects-btn">← Back to All Subjects</button>
                <div class="subject-title-area">
                    <span class="subject-title-icon">${subject.icon}</span>
                    <div><h2>${subject.subtitle || subject.title}</h2><p>${subject.description}</p></div>
                </div>
                <div class="subject-resource-switch">
                    <button class="section-tab-btn ${this.activeSection === 'quizzes' ? 'active' : ''}" data-section="quizzes">📝 Quizzes (${subjectQuizzes.length})</button>
                    <button class="section-tab-btn ${this.activeSection === 'notes' ? 'active' : ''}" data-section="notes">📖 Study Notes (${subjectNotes.length})</button>
                </div>
            </div>
            ${contentHTML}
        `;
    }

    renderNotesSection(notes = this.studyNotes) {
        const notesCardsHTML = notes.map(note => `
            <div class="note-card" data-note-id="${note.id}">
                <div class="subject-card-header" style="background: ${note.bgGradient}">
                    <div class="subject-card-icon">${note.icon}</div>
                    <span class="subject-card-badge" style="background: ${note.badgeColor}">${note.subjectCode}</span>
                </div>
                <div class="subject-card-body">
                    <div class="subject-card-code">Study Note</div>
                    <h3 class="subject-card-title">${note.title}</h3>
                    <p class="subject-card-desc">${note.description}</p>
                </div>
                <div class="subject-card-footer">
                    <button class="btn btn-primary open-note-btn" data-note-id="${note.id}">
                        Read Note →
                    </button>
                </div>
            </div>
        `).join('');

        return `
            <div class="landing-header"><h2>Study Notes</h2><p>Read structured revision notes, diagrams, and self-test questions.</p></div>
            <div class="subject-cards-grid notes-grid">
                ${notesCardsHTML}
            </div>
        `;
    }

    renderNoteViewer(note) {
        return `
            <div class="note-fullscreen-layout">
                <aside class="note-sidebar">
                    <button class="btn btn-secondary btn-small back-to-notes-btn" style="width: 100%; justify-content: center;">
                        ← Back to Study Notes
                    </button>
                    <div class="note-sidebar-details">
                        <span class="subject-card-badge" style="background: ${note.badgeColor}; display: inline-block; margin-bottom: 0.5rem;">${note.subjectCode}</span>
                        <h3>${note.icon} ${note.title}</h3>
                        <p>${note.description}</p>
                    </div>
                    <div class="note-sidebar-settings">
                        <div class="note-settings-label">Text Size (<span class="note-font-size-label">${this.noteFontSize}px</span>)</div>
                        <div class="note-font-controls">
                            <button class="btn btn-secondary btn-small note-font-btn" data-font-action="dec" aria-label="Decrease font size">A-</button>
                            <button class="btn btn-secondary btn-small note-font-btn" data-font-action="reset" aria-label="Reset font size">Reset</button>
                            <button class="btn btn-secondary btn-small note-font-btn" data-font-action="inc" aria-label="Increase font size">A+</button>
                        </div>
                    </div>
                </aside>
                <div class="note-main-content">
                    <div class="note-shadow-host"></div>
                </div>
            </div>
        `;
    }

    render() {
        if (store.getState().view !== 'landing') return;

        if (this.selectedSubjectId === null) {
            this.container.innerHTML = `<div class="landing-container active">${this.renderSubjectOverview()}</div>`;
            return;
        }

        const subject = this.subjects.find(item => item.id === this.selectedSubjectId);
        if (!subject) {
            this.selectedSubjectId = null;
            this.activeSection = null;
            this.activeNote = null;
            this.render();
            return;
        }

        if (!this.activeSection) this.activeSection = 'notes';

        const subjectContent = this.renderSubjectDetail(subject);
        let pageContent = subjectContent;
        if (this.activeSection === 'notes' && this.activeNote) {
            const headerAndTabs = subjectContent.slice(0, subjectContent.indexOf('<div class="landing-header">'));
            pageContent = `${headerAndTabs}${this.renderNoteViewer(this.activeNote)}`;
        }
        this.container.innerHTML = `<div class="landing-container active">${pageContent}</div>`;

        if (this.activeNote) {
            const host = this.container.querySelector('.note-shadow-host');
            if (host) {
                const shadow = host.attachShadow({ mode: 'open' });
                const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                const scopedCSS = `${this.activeNote.css || adbmsL1NoteCSS}${this.activeNote.mobileCSS || ''}`
                    .replace(/:root\[data-theme="dark"\]/g, '.note-shadow-root[data-theme="dark"]')
                    .replace(/:root/g, '.note-shadow-root')
                    .replace(/\bhtml\b/g, '.note-shadow-root')
                    .replace(/\bbody\b/g, '.note-shadow-root');
                shadow.innerHTML = `<style>${scopedCSS}\n.note-shadow-root { background: transparent; color: var(--ink); font-size: var(--base-size, 18px); }\n.note-shadow-root main { padding: 0; max-width: 100%; }\n.note-shadow-root .layout { width: 100%; max-width: none; margin: 0; padding: 0; box-sizing: border-box; }\n.note-shadow-root .layout > main { width: 100%; max-width: none; min-width: 0; margin: 0; }\n.note-shadow-root .grid-2, .note-shadow-root .grid-3, .note-shadow-root .cards { align-items: start; }\n.note-shadow-root .card, .note-shadow-root .mini-card, .note-shadow-root .note { height: auto; }</style><div class="note-shadow-root" data-theme="${isLight ? 'light' : 'dark'}" style="--base-size: ${this.noteFontSize}px;"><main>${this.activeNote.html}</main></div>`;
                shadow.addEventListener('click', event => {
                    const link = event.target.closest('a[href^="#"]');
                    if (!link) return;
                    const targetId = decodeURIComponent(link.getAttribute('href').slice(1));
                    const target = shadow.getElementById(targetId);
                    if (!target) return;
                    event.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            }
        }
    }

    renderSubjectQuizList(subject) {
        const sets = this.quizSets.filter(set => set.subjectId === subject.id);
        if (!sets.length) return `<div class="empty-subject-card"><div class="empty-icon">📝</div><h3>Quizzes Coming Soon</h3><p>Practice question sets for <strong>${subject.title}</strong> are currently under preparation.</p></div>`;
        return `<div class="landing-header"><h2>Quizzes</h2><p>Select a practice set for ${subject.code}.</p></div><div class="quiz-sets-grid">${sets.map(set => `<div class="quiz-set-card"><div class="quiz-set-icon">${subject.icon}</div><div class="quiz-set-info"><h3>${set.title}</h3><p>${set.description}</p><div class="quiz-set-meta"><span class="meta-badge">${set.questionCount || (set.questions ? set.questions.length : 0)} Questions</span></div></div><button class="btn btn-primary start-quiz-btn" data-set-id="${set.id}">Start Practice</button></div>`).join('')}</div>`;
    }
}
