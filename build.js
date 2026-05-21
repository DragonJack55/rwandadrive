const fs = require('fs');
const path = require('path');

console.log('Starting RwandaDrive production build...');

const HEAD_FILE = path.join(__dirname, 'template_head.html');
const QS_FILE = path.join(__dirname, 'questions_formatted.js');
const LOGIC_FILE = path.join(__dirname, 'app_logic.js');
const RENDER1_FILE = path.join(__dirname, 'app_render.js');
const RENDER2_FILE = path.join(__dirname, 'app_render2.js');
const MAIN_FILE = path.join(__dirname, 'app_main.js');
const OUTPUT_FILE = path.join(__dirname, 'index.html');

try {
  const head = fs.readFileSync(HEAD_FILE, 'utf8');
  const qs = fs.readFileSync(QS_FILE, 'utf8');
  const logic = fs.readFileSync(LOGIC_FILE, 'utf8');
  const render1 = fs.readFileSync(RENDER1_FILE, 'utf8');
  const render2 = fs.readFileSync(RENDER2_FILE, 'utf8');
  const main = fs.readFileSync(MAIN_FILE, 'utf8');

  const finalHtml = `${head}
const QS = ${qs};
${logic}
${render1}
${render2}
${main}
</script>
</body>
</html>`;

  fs.writeFileSync(OUTPUT_FILE, finalHtml);
  console.log(`Successfully compiled index.html! (${finalHtml.length} characters)`);
} catch (err) {
  console.error('Build failed:', err.message);
  process.exit(1);
}
