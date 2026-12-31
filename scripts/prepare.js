const fs = require('node:fs');
fs.mkdirSync('reports', { recursive: true });
const files = process.argv[2] === 'api' ? ['api.json', 'api.xml'] : ['ui.json'];
for (const name of files) fs.rmSync('reports/' + name, {force: true});
