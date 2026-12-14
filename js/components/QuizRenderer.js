import { store } from '../core/Store.js';

export class QuizRenderer {
    constructor(containerId, quizSets) {
        this.container = document.getElementById(containerId);
        this.quizSets = quizSets;
        this.handleOptionClick = this.handleOptionClick.bind(this);
        this.handleNextClick = this.handleNextClick.bind(this);
        this.handleSubmitFillBlanks = this.handleSubmitFillBlanks.bind(this);
        this.handleSubmitWrittenAnswer = this.handleSubmitWrittenAnswer.bind(this);
        this.handleSubmitMultiSelect = this.handleSubmitMultiSelect.bind(this);
    }

    mount() {
        this.bindEvents();
        this.render();
        this.unsubscribe = store.subscribe(() => {
            if (store.getState().view === 'quiz') {
                this.render();
            }
        });
    }

    unmount() {
        this.container.removeEventListener('click', this.handleOptionClick);
        this.container.removeEventListener('click', this.handleNextClick);
        this.container.removeEventListener('click', this.handleSubmitFillBlanks);
        this.container.removeEventListener('click', this.handleSubmitWrittenAnswer);
        this.container.removeEventListener('click', this.handleSubmitMultiSelect);
        if (this.unsubscribe) this.unsubscribe();
        this.container.innerHTML = '';
    }

    bindEvents() {
        this.container.addEventListener('click', this.handleOptionClick);
        this.container.addEventListener('click', this.handleNextClick);
        this.container.addEventListener('click', this.handleSubmitFillBlanks);
        this.container.addEventListener('click', this.handleSubmitWrittenAnswer);
        this.container.addEventListener('click', this.handleSubmitMultiSelect);
    }

    handleOptionClick(e) {
        const optionBtn = e.target.closest('.option-btn');
        if (!optionBtn || optionBtn.disabled) return;

        const state = store.getState();
        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;
        
        const question = activeSet.questions[state.currentIndex];
        if (question.type === 'fill_in_blanks') return;

        const selectedIndex = parseInt(optionBtn.dataset.optionIndex);
        const currentSetAnswers = state.answers[state.activeSetId] || {};
        const currentAnswerRecord = currentSetAnswers[state.currentIndex] || {};

        if (question.correctAnswerIndices && question.correctAnswerIndices.length > 1) {
            // Multi-select mode
            let selectedIndices = currentAnswerRecord.selectedIndices ? [...currentAnswerRecord.selectedIndices] : [];
            const idxInArray = selectedIndices.indexOf(selectedIndex);
            if (idxInArray > -1) {
                selectedIndices.splice(idxInArray, 1);
            } else {
                selectedIndices.push(selectedIndex);
            }
            selectedIndices.sort((a, b) => a - b);

            store.setState({
                answers: {
                    ...state.answers,
                    [state.activeSetId]: {
                        ...currentSetAnswers,
                        [state.currentIndex]: {
                            selectedIndices,
                            isSubmitted: false
                        }
                    }
                }
            });
        } else {
            // Single select mode
            const isCorrect = selectedIndex === question.correctAnswerIndex;
            store.setState({
                answers: {
                    ...state.answers,
                    [state.activeSetId]: {
                        ...currentSetAnswers,
                        [state.currentIndex]: {
                            selectedIndex,
                            isCorrect
                        }
                    }
                }
            });
        }
    }

    handleSubmitMultiSelect(e) {
        const submitBtn = e.target.closest('#submit-multiselect');
        if (!submitBtn || submitBtn.disabled) return;

        const state = store.getState();
        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;

        const question = activeSet.questions[state.currentIndex];
        const currentSetAnswers = state.answers[state.activeSetId] || {};
        const currentAnswerRecord = currentSetAnswers[state.currentIndex] || {};
        const selectedIndices = currentAnswerRecord.selectedIndices || [];

        if (selectedIndices.length === 0) {
            alert('Please select at least one option before submitting.');
            return;
        }

        const correctIndices = question.correctAnswerIndices || [question.correctAnswerIndex];
        const isCorrect = selectedIndices.length === correctIndices.length &&
            selectedIndices.every(val => correctIndices.includes(val));

        store.setState({
            answers: {
                ...state.answers,
                [state.activeSetId]: {
                    ...currentSetAnswers,
                    [state.currentIndex]: {
                        ...currentAnswerRecord,
                        isCorrect,
                        isSubmitted: true
                    }
                }
            }
        });
    }

    handleSubmitFillBlanks(e) {
        const submitBtn = e.target.closest('#submit-fill-blanks');
        if (!submitBtn || submitBtn.disabled) return;

        const state = store.getState();
        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;

        const question = activeSet.questions[state.currentIndex];
        if (question.type !== 'fill_in_blanks') return;

        const selectEls = this.container.querySelectorAll('.fill-blank-select');
        const selectedBlanks = {};
        const blankResults = {};
        let allCorrect = true;
        let anyUnanswered = false;

        selectEls.forEach(select => {
            const idx = select.dataset.blankIndex;
            const val = select.value;
            if (!val) anyUnanswered = true;
            selectedBlanks[idx] = val;

            const blankConfig = question.blanks[idx];
            const isBlankCorrect = val === (blankConfig ? blankConfig.correctAnswer : '');
            blankResults[idx] = isBlankCorrect;
            if (!isBlankCorrect) allCorrect = false;
        });

        if (anyUnanswered) {
            alert('Please select an option for all dropdown blanks before submitting.');
            return;
        }

        const currentSetAnswers = state.answers[state.activeSetId] || {};

        store.setState({
            answers: {
                ...state.answers,
                [state.activeSetId]: {
                    ...currentSetAnswers,
                    [state.currentIndex]: {
                        selectedBlanks,
                        blankResults,
                        isCorrect: allCorrect
                    }
                }
            }
        });
    }

    handleSubmitWrittenAnswer(e) {
        const submitBtn = e.target.closest('#submit-written-answer');
        if (!submitBtn || submitBtn.disabled) return;

        const state = store.getState();
        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;

        const question = activeSet.questions[state.currentIndex];
        if (question.type !== 'written_answer') return;

        const answer = this.container.querySelector('#written-answer-input').value.trim();
        if (!answer) {
            alert('Please enter your answer before submitting.');
            return;
        }

        const currentSetAnswers = state.answers[state.activeSetId] || {};
        store.setState({
            answers: {
                ...state.answers,
                [state.activeSetId]: {
                    ...currentSetAnswers,
                    [state.currentIndex]: { writtenAnswer: answer, isCorrect: false }
                }
            }
        });
    }

    handleNextClick(e) {
        const nextBtn = e.target.closest('#next-btn');
        if (!nextBtn || nextBtn.disabled) return;

        const state = store.getState();
        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;

        if (state.currentIndex < activeSet.questions.length - 1) {
            store.setState({ currentIndex: state.currentIndex + 1 });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            store.setState({ view: 'result' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    render() {
        const state = store.getState();
        if (state.view !== 'quiz' || !state.activeSetId) return;

        const activeSet = this.quizSets.find(s => s.id === state.activeSetId);
        if (!activeSet) return;

        const question = activeSet.questions[state.currentIndex];
        const currentSetAnswers = state.answers[state.activeSetId] || {};
        const answerRecord = currentSetAnswers[state.currentIndex];
        const isAnswered = answerRecord !== undefined;

        if (question.type === 'written_answer') {
            this.container.innerHTML = `
                <div class="quiz-card active">
                    <div class="question-header">
                        <span class="question-type-badge">Written Practice</span>
                        <h2 class="question-title">${this.escapeHtml(question.questionText || question.question)}</h2>
                    </div>
                    <label class="written-answer-label" for="written-answer-input">Your answer</label>
                    <textarea id="written-answer-input" class="written-answer-input" rows="8" placeholder="Write your answer here..." ${isAnswered ? 'disabled' : ''}>${isAnswered ? this.escapeHtml(answerRecord.writtenAnswer) : ''}</textarea>
                    ${isAnswered ? `
                        <div class="explanation-box visible">
                            <h4>Model answer</h4>
                            <div class="explanation-text">${this.escapeHtml(question.modelAnswer).replace(/\n/g, '<br>')}</div>
                            ${question.explanation ? `<div class="explanation-text written-answer-explanation">${this.escapeHtml(question.explanation)}</div>` : ''}
                        </div>
                    ` : ''}
                    <div class="action-container">
                        ${!isAnswered ? '<button class="btn btn-secondary" id="submit-written-answer">Submit Answer</button>' : ''}
                        <button class="btn btn-primary" id="next-btn" ${!isAnswered ? 'disabled' : ''}>Next Question</button>
                    </div>
                </div>
            `;
            return;
        }

        // Fill in the blanks question type
        if (question.type === 'fill_in_blanks') {
            let processedText = question.questionText || question.question;

            if (question.blanks && Array.isArray(question.blanks)) {
                question.blanks.forEach((blank, idx) => {
                    const userChoice = isAnswered && answerRecord.selectedBlanks ? answerRecord.selectedBlanks[idx] : '';
                    const isBlankCorrect = isAnswered && answerRecord.blankResults ? answerRecord.blankResults[idx] : null;

                    let userChoiceEscaped = this.escapeHtml(userChoice);
                    let selectHTML = '';
                    if (isAnswered) {
                        const badge = isBlankCorrect 
                            ? `<span class="blank-badge correct" title="Correct">✔</span>` 
                            : `<span class="blank-badge incorrect" title="Incorrect (Correct: ${this.escapeHtml(blank.correctAnswer)})">✖</span>`;
                        
                        selectHTML = `
                            <span class="inline-blank-container ${isBlankCorrect ? 'is-correct' : 'is-incorrect'}">
                                <select class="fill-blank-select answered" disabled>
                                    <option value="${userChoiceEscaped}">${userChoiceEscaped || 'Unanswered'}</option>
                                </select>
                                ${badge}
                            </span>
                        `;
                    } else {
                        const optionsStr = blank.options.map(opt => `<option value="${this.escapeHtml(opt)}">${this.escapeHtml(opt)}</option>`).join('');
                        selectHTML = `
                            <span class="inline-blank-container">
                                <select class="fill-blank-select" data-blank-index="${idx}">
                                    <option value="">Choose...</option>
                                    ${optionsStr}
                                </select>
                            </span>
                        `;
                    }

                    processedText = processedText.replace(`[[blank_${idx}]]`, selectHTML);
                });
            }

            const isCorrect = isAnswered ? answerRecord.isCorrect : null;
            let explanationHTML = '';
            if (isAnswered) {
                explanationHTML = `
                    <div class="explanation-box visible">
                        <h4>${isCorrect ? 'Correct!' : 'Partially / Incorrect!'}</h4>
                        <div class="explanation-text">${question.explanation}</div>
                    </div>
                `;
            }

            this.container.innerHTML = `
                <div class="quiz-card active">
                    <div class="question-header">
                        <span class="question-type-badge">Fill in the Blanks</span>
                    </div>
                    
                    <div class="fill-blanks-text" id="fill-blanks-container">
                        ${processedText}
                    </div>

                    ${question.resourcePath ? `<img src="${question.resourcePath}" alt="Question Image" class="question-image">` : ''}
                    
                    ${explanationHTML}
                    
                    <div class="action-container">
                        ${!isAnswered ? `
                            <button class="btn btn-secondary" id="submit-fill-blanks">
                                Check Answer
                            </button>
                        ` : ''}
                        <button class="btn btn-primary" id="next-btn" ${!isAnswered ? 'disabled' : ''}>
                            Next Question
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        // Standard MCQ or Multi-select question type
        const isMultiSelect = question.correctAnswerIndices && question.correctAnswerIndices.length > 1;
        const selectedOption = isAnswered ? answerRecord.selectedIndex : null;
        const selectedIndices = isAnswered && answerRecord.selectedIndices ? answerRecord.selectedIndices : (answerRecord && answerRecord.selectedIndex !== undefined ? [answerRecord.selectedIndex] : []);
        const isSubmitted = isAnswered ? (isMultiSelect ? answerRecord.isSubmitted : true) : false;
        const isCorrect = isAnswered ? answerRecord.isCorrect : null;

        const isRoman = question.optionsFormat === 'roman' || (question.options && question.options.length === 5);
        const romanLetters = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.'];
        const stdLetters = ['A', 'B', 'C', 'D', 'E', 'F'];

        const optionsHTML = question.options.map((option, index) => {
            let btnClass = 'option-btn';
            
            if (isSubmitted) {
                const correctIndices = question.correctAnswerIndices || [question.correctAnswerIndex];
                const isThisCorrect = correctIndices.includes(index);
                const isThisSelected = selectedIndices.includes(index);

                if (isThisCorrect) {
                    btnClass += ' correct';
                } else if (isThisSelected) {
                    btnClass += ' incorrect selected';
                }
            } else if (isMultiSelect) {
                if (selectedIndices.includes(index)) {
                    btnClass += ' selected';
                }
            } else if (isAnswered) {
                if (index === question.correctAnswerIndex) {
                    btnClass += ' correct';
                } else if (index === selectedOption) {
                    btnClass += ' incorrect selected';
                }
            }

            const letterLabel = isRoman ? (romanLetters[index] || (index+1)+'.') : (stdLetters[index] || (index+1));

            return `
                <button class="${btnClass}" data-option-index="${index}" ${isSubmitted ? 'disabled' : ''} aria-label="Option ${letterLabel}">
                    <span class="option-letter">${letterLabel}</span>
                    <span class="option-text">${this.escapeHtml(option)}</span>
                </button>
            `;
        }).join('');

        let explanationHTML = '';
        if (isSubmitted) {
            explanationHTML = `
                <div class="explanation-box visible">
                    <h4>${isCorrect ? 'Correct!' : 'Incorrect!'}</h4>
                    <div class="explanation-text">${question.explanation}</div>
                </div>
            `;
        }

        const questionTitle = question.questionText || question.question;
        const codeHTML = question.code ? `
            <div class="question-code-block">
                <pre><code>${this.escapeHtml(question.code)}</code></pre>
            </div>
        ` : '';

        const badgeHTML = isMultiSelect ? `<div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px; font-weight: 600;">[Multiple Answers Required - Select all that apply]</div>` : '';

        this.container.innerHTML = `
            <div class="quiz-card active">
                <div class="question-header">
                    ${badgeHTML}
                    <h2 class="question-title">${questionTitle}</h2>
                    ${codeHTML}
                    ${question.resourcePath ? `<img src="${question.resourcePath}" alt="Question Image" class="question-image">` : ''}
                </div>
                
                <div class="options-container" id="options-container">
                    ${optionsHTML}
                </div>
                
                ${explanationHTML}
                
                <div class="action-container">
                    ${isMultiSelect && !isSubmitted ? `
                        <button class="btn btn-secondary" id="submit-multiselect">
                            Submit Answers
                        </button>
                    ` : ''}
                    <button class="btn btn-primary" id="next-btn" ${!isSubmitted ? 'disabled' : ''}>
                        Next Question
                    </button>
                </div>
            </div>
        `;
    }
}

