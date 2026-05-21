const fs = require('fs');
const qs = JSON.parse(fs.readFileSync('./questions_formatted.js','utf8'));
const qsJS = JSON.stringify(qs);
fs.writeFileSync('./qs_embed.js', 'const QS=' + qsJS + ';');
console.log('Written', qs.length, 'questions to qs_embed.js');
