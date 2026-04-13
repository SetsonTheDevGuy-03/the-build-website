const fs = require('fs');
const content = fs.readFileSync('wtf-platform.html', 'utf-8');

// 1. Extract CSS
const styleMatch = content.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) fs.writeFileSync('src/index.css', styleMatch[1].trim());

// 2. Extract Data Store
const scriptMatch = content.match(/const store = {[\s\S]*?};\n/);
if (scriptMatch) {
  fs.writeFileSync('src/store.js', 'export ' + scriptMatch[0]);
}

// Ensure components dir exists
if (!fs.existsSync('src/components')) fs.mkdirSync('src/components');

// 3. Extract Functions
// We look for function renderSomething() { return `...`; }
const renderRegex = /function (render[A-Z][a-zA-Z0-9_]*)(\([^)]*\))\s*{\s*(?:const [\s\S]*?)?return `([\s\S]*?)`;\n}/g;

let match;
while ((match = renderRegex.exec(content)) !== null) {
  const funcName = match[1];
  const params = match[2];
  let jsx = match[3];

  // Convert HTML to JSX
  jsx = jsx.replace(/class=/g, 'className=');
  jsx = jsx.replace(/onclick=/g, 'onClick=');
  jsx = jsx.replace(/style="([^"]*)"/g, (m, styleStr) => {
    // Basic inline style to object converter. Very rudimentary.
    if (!styleStr.trim()) return m;
    const rules = styleStr.split(';').filter(r => r.trim());
    const objStr = rules.map(r => {
      const parts = r.split(':');
      if (parts.length < 2) return '';
      const key = parts[0].trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      const val = parts.slice(1).join(':').trim();
      return `${key}: '${val}'`;
    }).filter(x => x).join(', ');
    return `style={{${objStr}}}`;
  });
  
  // Close unclosed SVG tags manually if any like <circle>, <line>, <path>, <rect>, <polyline>, <input>
  const selfClosing = ['circle', 'line', 'path', 'rect', 'polyline', 'input', 'img', 'br', 'hr'];
  selfClosing.forEach(tag => {
    const rx = new RegExp(`<${tag}([^>]*)>`, 'g');
    jsx = jsx.replace(rx, (m, attrs) => {
      if (attrs.endsWith('/')) return m; // already closed
      return `<${tag}${attrs} />`;
    });
  });

  // Export Component
  const compName = funcName.replace('render', '');
  const isDetail = compName.endsWith('Detail');
  
  let fileContent = `import React from 'react';\nimport { store } from '../store';\n\n`;
  fileContent += `export default function ${compName}${params} {\n`;
  
  // Extract let/const before return
  const fullFuncBody = content.substring(match.index, match.index + match[0].length);
  const prep = fullFuncBody.substring(fullFuncBody.indexOf('{') + 1, fullFuncBody.indexOf('return `')).trim();
  if (prep) {
    fileContent += `  ${prep}\n`;
  }
  
  fileContent += `  return (\n    <>\n      {/* Using dangerouslySetInnerHTML because of dynamic template literals with \${} */}\n      <div dangerouslySetInnerHTML={{ __html: \`${match[3].replace(/\\/g, '\\\\').replace(/`/g, '\\`')}\` }} />\n    </>\n  );\n}\n`;
  
  fs.writeFileSync(`src/components/${compName}.jsx`, fileContent);
}

console.log("Extraction complete!");
