const fs = require('fs');

// Mock localStorage
const storage = {};
const safeStorage = {
    getItem: (key) => storage[key] || null,
    setItem: (key, val) => storage[key] = val.toString()
};

// Load questions from index.html (extracting manually or just loading the formatted file)
const questions = JSON.parse(fs.readFileSync('questions_data.json', 'utf8'));

let state = {
    stats: {},
    questionsPool: []
};

function startMode(mode) {
    const allIndices = questions.map((_, i) => i);
    const sessionQuestions = [];
    
    if (mode === 'learn') {
        const unvisited = allIndices.filter(i => !state.stats[i]);
        const wrongOnes = allIndices.filter(i => state.stats[i] && state.stats[i].wrong > 0);
        const priorityPool = [...unvisited, ...wrongOnes];
        const randomPool = allIndices.filter(i => !priorityPool.includes(i));
        const combined = [...priorityPool.sort(() => Math.random() - 0.5), ...randomPool.sort(() => Math.random() - 0.5)];
        for (let i = 0; i < 10; i++) {
            const qIndex = combined[i % questions.length];
            sessionQuestions.push({id: questions[qIndex].id, originalIndex: qIndex});
        }
    } else if (mode === 'exam') {
        const sortedByDifficulty = allIndices.sort((a, b) => {
            const wrongA = state.stats[a] ? state.stats[a].wrong : 0;
            const wrongB = state.stats[b] ? state.stats[b].wrong : 0;
            return wrongB - wrongA;
        });
        const hardestPool = sortedByDifficulty.slice(0, 40);
        const othersPool = sortedByDifficulty.slice(40);
        const selection = [
            ...hardestPool.sort(() => Math.random() - 0.5).slice(0, 10),
            ...othersPool.sort(() => Math.random() - 0.5).slice(0, 10)
        ];
        selection.forEach(idx => sessionQuestions.push({id: questions[idx].id, originalIndex: idx}));
    }
    return sessionQuestions;
}

console.log("--- TEST 1: Initial Learn Mode (Expect IDs 1-10) ---");
console.log(startMode('learn').map(q => q.id));

console.log("\n--- TEST 2: Simulate failing Q1 and Q2 ---");
state.stats[0] = { right: 0, wrong: 5 }; // Question ID 1 (index 0)
state.stats[1] = { right: 0, wrong: 3 }; // Question ID 2 (index 1)

console.log("\n--- TEST 3: Exam Mode (Should include IDs 1 and 2 first) ---");
const exam = startMode('exam');
console.log("Exam Q IDs:", exam.map(q => q.id));
if (exam.some(q => q.id === 1) && exam.some(q => q.id === 2)) {
    console.log("SUCCESS: Hardest questions (1 & 2) prioritized!");
}

console.log("\n--- TEST 4: Learn Mode (Should prioritize failed questions) ---");
const learn = startMode('learn');
console.log("Learn Q IDs:", learn.map(q => q.id));
