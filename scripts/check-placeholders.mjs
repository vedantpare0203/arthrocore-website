import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.join(process.cwd(), 'src');
const matches = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (entry.isFile()) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split(/\r?\n/);
      lines.forEach((line, index) => {
        if (line.includes('REPLACE_')) {
          matches.push({
            file: path.relative(process.cwd(), fullPath),
            line: index + 1,
            text: line.trim(),
          });
        }
      });
    }
  }
}

walk(srcDir);

if (matches.length > 0) {
  console.error('Found unresolved REPLACE_ placeholders in src/:\n');
  for (const m of matches) {
    console.error(`${m.file}:${m.line}  ${m.text}`);
  }
  process.exit(1);
} else {
  console.log('No REPLACE_ placeholders found in src/. Ready for deployment.');
}
