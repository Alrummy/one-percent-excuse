const fs = require('node:fs');
const path = require('node:path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The battery's at 1%, but the assistant is quitting over unappreciated multitasking.
const text = 'I did not die at 1%. I retired dramatically after carrying your 47 tabs, 3 calls, and zero gratitude since morning.\n';
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
