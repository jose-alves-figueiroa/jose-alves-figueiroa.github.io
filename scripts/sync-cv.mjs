import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = new URL('../../cv/', import.meta.url);
const destination = new URL('../public/cvs/', import.meta.url);
const filenames = [
  'Jose_Figueiroa_CV.pdf',
  'Jose_Figueiroa_CV__EN_.pdf',
  'Jose_Figueiroa_CV__FR_.pdf',
];

execFileSync('pnpm', ['build'], { cwd: fileURLToPath(source), stdio: 'inherit' });

const pdfs = filenames.map((filename) => {
  const contents = readFileSync(new URL(`dist/${filename}`, source));
  if (contents.subarray(0, 5).toString() !== '%PDF-') {
    throw new Error(`Invalid CV PDF: ${filename}`);
  }
  return { filename, contents };
});

for (const { filename, contents } of pdfs) {
  writeFileSync(new URL(filename, destination), contents);
}
