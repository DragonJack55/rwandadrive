const fs = require('fs');

const questions = fs.readFileSync('questions_formatted.js', 'utf8');
let indexHtml = fs.readFileSync('index.html', 'utf8');

// Use a regex to find the questions array and replace it
const regex = /const questions = \[[\s\S]*?\];/;
const replacement = `const questions = ${questions};`;

indexHtml = indexHtml.replace(regex, replacement);

fs.writeFileSync('index.html', indexHtml);
console.log('Successfully updated index.html with ' + JSON.parse(questions).length + ' questions.');
