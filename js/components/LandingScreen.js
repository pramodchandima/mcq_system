import { store } from '../core/Store.js';
import { adbmsL1NoteCSS, adbmsL1NoteHTML, adbmsL2NoteCSS, adbmsL2NoteHTML } from '../data/adbms_notes.js';

export class LandingScreen {
    constructor(containerId, quizSets, subjects) {
        this.container = document.getElementById(containerId);
        this.quizSets = quizSets;
        this.subjects = subjects || [];
        this.selectedSubjectId = null; // null means "all subjects overview"
        this.activeSection = 'quizzes'; // 'quizzes' | 'notes'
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
        // Handle Main Section tab click (Quizzes vs Notes)
        const sectionBtn = e.target.closest('.section-tab-btn');
        if (sectionBtn) {
            const section = sectionBtn.dataset.section;
            if (section && section !== this.activeSection) {
                this.activeSection = section;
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
            this.render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Handle Subject tab click
        const tabBtn = e.target.closest('.subject-tab-btn');
        if (tabBtn) {
            const subjectId = tabBtn.dataset.subjectId;
            this.selectedSubjectId = subjectId === 'all' ? null : subjectId;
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
            const badgeText = setNum > 0 ? `${setNum} Quiz ${setNum === 1 ? 'Set' : 'Sets'}` : 'Coming Soon';
            const isComingSoon = setNum === 0;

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
                            ${isComingSoon ? 'View Subject Details' : 'Explore Quizzes →'}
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

        let contentHTML = '';
        if (subjectQuizzes.length === 0) {
            contentHTML = `
                <div class="empty-subject-card">
                    <div class="empty-icon">${subject.icon}</div>
                    <h3>Quizzes Coming Soon</h3>
                    <p>Practice question sets for <strong>${subject.title}</strong> are currently under preparation.</p>
                    <button class="btn btn-secondary back-to-subjects-btn">← Back to All Subjects</button>
                </div>
            `;
        } else {
            const quizCardsHTML = subjectQuizzes.map(set => {
                return `
                    <div class="quiz-set-card">
                        <div class="quiz-set-icon">${subject.icon}</div>
                        <div class="quiz-set-info">
                            <h3>${set.title}</h3>
                            <p>${set.description}</p>
                            <div class="quiz-set-meta">
                                <span class="meta-badge">${set.questionCount || (set.questions ? set.questions.length : 0)} Questions</span>
                            </div>
                        </div>
                        <button class="btn btn-primary start-quiz-btn" data-set-id="${set.id}">Start Practice</button>
                    </div>
                `;
            }).join('');

            contentHTML = `
                <div class="quiz-sets-grid">
                    ${quizCardsHTML}
                </div>
            `;
        }

        return `
            <div class="subject-detail-header">
                <button class="btn btn-secondary btn-small back-to-subjects-btn">
                    ← Back to All Subjects
                </button>
                <div class="subject-title-area">
                    <span class="subject-title-icon">${subject.icon}</span>
                    <div>
                        <h2>${subject.subtitle || subject.title}</h2>
                        <p>${subject.description}</p>
                    </div>
                </div>
            </div>
            ${contentHTML}
        `;
    }

    renderNotesSection() {
        const notesCardsHTML = this.studyNotes.map(note => `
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
            <div class="landing-header">
                <h2>Study Notes</h2>
                <p>Read structured revision notes, diagrams, and self-test questions.</p>
            </div>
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
                        ← Back to Notes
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

        const sectionTabsHTML = `
            <div class="main-section-tabs" role="tablist" aria-label="Main sections">
                <button class="section-tab-btn ${this.activeSection === 'quizzes' ? 'active' : ''}" data-section="quizzes" role="tab" aria-selected="${this.activeSection === 'quizzes'}">
                    📝 Quizzes
                </button>
                <button class="section-tab-btn ${this.activeSection === 'notes' ? 'active' : ''}" data-section="notes" role="tab" aria-selected="${this.activeSection === 'notes'}">
                    📖 Study Notes (${this.studyNotes.length})
                </button>
            </div>
        `;

        if (this.activeSection === 'notes') {
            const notesBody = this.activeNote
                ? this.renderNoteViewer(this.activeNote)
                : this.renderNotesSection();

            this.container.innerHTML = `
                <div class="landing-container active">
                    ${sectionTabsHTML}
                    ${notesBody}
                </div>
            `;

            if (this.activeNote) {
                const host = this.container.querySelector('.note-shadow-host');
                if (host) {
                    const shadow = host.attachShadow({ mode: 'open' });
                    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                    const scopedCSS = (this.activeNote.css || adbmsL1NoteCSS)
                        .replace(/:root\[data-theme="dark"\]/g, '.note-shadow-root[data-theme="dark"]')
                        .replace(/:root/g, '.note-shadow-root')
                        .replace(/\bhtml\b/g, '.note-shadow-root')
                        .replace(/\bbody\b/g, '.note-shadow-root');
                    shadow.innerHTML = `
                        <style>${scopedCSS}\n.note-shadow-root { background: transparent; color: var(--ink); font-size: var(--base-size, 18px); }\n.note-shadow-root main { padding: 0; max-width: 100%; }\n.note-shadow-root .grid-2, .note-shadow-root .grid-3, .note-shadow-root .cards { align-items: start; }\n.note-shadow-root .card, .note-shadow-root .mini-card, .note-shadow-root .note { height: auto; }</style>
                        <div class="note-shadow-root" data-theme="${isLight ? 'light' : 'dark'}" style="--base-size: ${this.noteFontSize}px;">
                            <main>${this.activeNote.html}</main>
                        </div>
                    `;
                }
            }
            return;
        }

        // Subject Tabs Navigation
        const tabsHTML = `
            <div class="subject-tabs">
                <button class="subject-tab-btn ${this.selectedSubjectId === null ? 'active' : ''}" data-subject-id="all">
                    📚 All Subjects
                </button>
                ${this.subjects.map(s => {
                    const setNum = this.quizSets.filter(q => q.subjectId === s.id).length;
                    return `
                        <button class="subject-tab-btn ${this.selectedSubjectId === s.id ? 'active' : ''}" data-subject-id="${s.id}">
                            ${s.icon} ${s.code} ${setNum > 0 ? `(${setNum})` : ''}
                        </button>
                    `;
                }).join('')}
            </div>
        `;

        let mainBodyHTML = '';
        if (this.selectedSubjectId === null) {
            mainBodyHTML = this.renderSubjectOverview();
        } else {
            const subject = this.subjects.find(s => s.id === this.selectedSubjectId);
            if (subject) {
                mainBodyHTML = this.renderSubjectDetail(subject);
            } else {
                mainBodyHTML = this.renderSubjectOverview();
            }
        }

        this.container.innerHTML = `
            <div class="landing-container active">
                ${sectionTabsHTML}
                ${tabsHTML}
                ${mainBodyHTML}
            </div>
        `;
    }
}
