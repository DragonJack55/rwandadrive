const fs = require('fs');

const rawText = fs.readFileSync('pdf_text.txt', 'utf8');

const questions = [];
const lines = rawText.split('\n');

let currentQuestion = null;

function addOption(q, letter, text, isCorrect) {
    const optIndex = ['a', 'b', 'c', 'd'].indexOf(letter.toLowerCase());
    if (optIndex !== -1) {
        q.opts[optIndex] = text.trim();
        if (isCorrect) q.ans = optIndex;
    }
}

lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    // Match question number
    const questionMatch = line.match(/^(\d+)[\.\s]+(.*)$/);
    if (questionMatch) {
        if (currentQuestion) questions.push(currentQuestion);
        currentQuestion = {
            id: parseInt(questionMatch[1]),
            q: questionMatch[2],
            opts: [],
            ans: -1,
            fact: ""
        };
        
        // Check if there's an option on the same line, e.g. "420. Question? (a) Opt"
        const inlineOpt = line.match(/\(([a-d])\)\s*(.*)$/i);
        if (inlineOpt) {
            currentQuestion.q = currentQuestion.q.replace(inlineOpt[0], '').trim();
            addOption(currentQuestion, inlineOpt[1], inlineOpt[2], true);
        }
        return;
    }

    if (currentQuestion) {
        const optMatch = line.match(/^[\(\[]?([a-d])[\)\.\s\]]+(.*)$/i);
        if (optMatch) {
            const isCorrect = line.startsWith('(') || line.startsWith('[') || line.includes('(' + optMatch[1] + ')') || line.includes('[' + optMatch[1] + ']');
            addOption(currentQuestion, optMatch[1], optMatch[2], isCorrect);
        } else if (line.match(/^\(([a-d])\)\s*(.*)$/i)) {
            const m = line.match(/^\(([a-d])\)\s*(.*)$/i);
            addOption(currentQuestion, m[1], m[2], true);
        } else {
            currentQuestion.q += " " + line;
        }
    }
});

if (currentQuestion) questions.push(currentQuestion);

// Post-process
const finalQuestions = questions.filter(q => q.q.length > 5 && q.ans !== -1).map(q => {
    // If we have fewer than 3 options, add dummy ones
    const labels = ['a', 'b', 'c', 'd'];
    const validOpts = q.opts.filter(o => o !== undefined);
    
    if (validOpts.length < 3) {
        const dummyOpts = [
            "Nta gisubizo cy'ukuri kirimo",
            "Ibisubizo byose ni ukuri",
            "Nta na kimwe muri ibi"
        ];
        let dummyIdx = 0;
        for (let i = 0; i < 4; i++) {
            if (q.opts[i] === undefined && dummyIdx < dummyOpts.length) {
                q.opts[i] = dummyOpts[dummyIdx++];
            }
        }
    }
    
    // Clean up undefined
    q.opts = q.opts.map(o => o || "Nta gisubizo");
    
    return q;
});

console.log(JSON.stringify(finalQuestions, null, 2));
