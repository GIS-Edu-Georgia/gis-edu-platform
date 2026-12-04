// Only needed on x64 processors without AVX2 (roughly pre-2013 Intel/AMD), where
// Astro's native compiler stops with "Illegal instruction". This swaps it for the
// official WebAssembly build of the same compiler, inside node_modules only.
// Run it again after every `npm install` / `npm ci`.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';

const root = new URL('../node_modules/@astrojs/', import.meta.url);
const { version } = JSON.parse(readFileSync(new URL('compiler-binding/package.json', root), 'utf8'));

execFileSync('npm', ['install', '--no-save', '--force', `@astrojs/compiler-binding-wasm32-wasi@${version}`], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
for (const name of ['linux-x64-gnu', 'linux-x64-musl', 'win32-x64-msvc', 'darwin-x64']) {
  rmSync(new URL(`compiler-binding-${name}`, root), { recursive: true, force: true });
}
console.log(`WebAssembly compiler ${version} is now in use.`);
