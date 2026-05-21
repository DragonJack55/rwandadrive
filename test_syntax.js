const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;
const html = fs.readFileSync('/Users/jack/Documents/Provis-/index.html', 'utf8');

const dom = new JSDOM(html, { runScripts: "dangerously" });
if (dom.window.document.errors && dom.window.document.errors.length > 0) {
  console.log("JSDOM Errors:", dom.window.document.errors);
}
console.log("App div content:", dom.window.document.getElementById('app').innerHTML.trim());
