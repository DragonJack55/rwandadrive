const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Find the questions start and end
const startMarker = 'const questions = ';
let splitStart = indexHtml.indexOf(startMarker);
let splitEnd = indexHtml.indexOf(';\n    let state = {');

if (splitStart === -1 || splitEnd === -1) {
  console.error('Could not find split points in index.html');
  process.exit(1);
}

const htmlTop = indexHtml.substring(0, splitStart + startMarker.length);
const htmlBottom = indexHtml.substring(splitEnd);

function escapeStringForTemplateLiteral(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\${/g, '\\${');
}

const escapedTop = escapeStringForTemplateLiteral(htmlTop);
const escapedBottom = escapeStringForTemplateLiteral(htmlBottom);

const fixIndexContent = `const fs = require('fs');

const htmlTop = \`${escapedTop}\`;

const questionsData = fs.readFileSync('questions_formatted.js', 'utf8');

const htmlBottom = \`\${questionsData}${escapedBottom}\`;

fs.writeFileSync('index.html', htmlTop + htmlBottom);
console.log('Fixed index.html and restored all logic.');
`;

fs.writeFileSync('fix_index.js', fixIndexContent);
console.log('Successfully updated fix_index.js!');
