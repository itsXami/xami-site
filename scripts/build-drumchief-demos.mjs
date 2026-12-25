// Copies facts from a checkout of the Drumchief repo and makes the demo MP3s (no npm dependencies; needs ffmpeg).
// Usage: node scripts/build-drumchief-demos.mjs <path to the Drumchief repo> <folder made by: DRUMS_Render --kits --out=DIR>
//
// - src/data/drumchief-library.json   how many sounds per category, and the kits with their styles
// - public/audio/drumchief/*.mp3      the kits in drumchief-demo-picks.json, each playing its own factory beat
// The renderer uses the same function as "Export" in the plugin. A loop shorter than 7 seconds is repeated; everything is
// turned down by 1.5 dB, so that the MP3 does not clip. Nothing else is changed.

import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [repo, renderDir] = process.argv.slice(2);
if (!repo || !renderDir) {
  console.error('Usage: node scripts/build-drumchief-demos.mjs <Drumchief repo> <render folder>');
  process.exit(1);
}
const read = async (f) => JSON.parse(await readFile(path.join(repo, 'resources', 'presets', f), 'utf8'));
const list = (x, key) => (Array.isArray(x) ? x : x[key]);
const sounds = list(await read('sounds.json'), 'sounds');
const kits = list(await read('kits.json'), 'kits').map((k) => ({ name: k.name, style: k.style }));
const beats = list(await read('beats.json'), 'beats');
const categories = {};
for (const s of sounds) categories[s.category] = (categories[s.category] ?? 0) + 1;
await writeFile(
  'src/data/drumchief-library.json',
  JSON.stringify({ sounds: sounds.length, categories, kits, beats: beats.length }, null, 2) + '\n',
);

const dir = 'public/audio/drumchief';
await mkdir(dir, { recursive: true });
const demos = [];
for (const name of JSON.parse(await readFile('src/data/drumchief-demo-picks.json', 'utf8'))) {
  const kit = kits.find((k) => k.name === name);
  if (!kit) throw new Error(`Not a Drumchief kit: ${name}`);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const wav = path.join(renderDir, `${slug}.wav`);
  const seconds = Number(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString(),
  );
  const rounds = Math.ceil(7 / seconds);
  execFileSync('ffmpeg', [
    '-nostdin', '-loglevel', 'error', '-y', '-stream_loop', String(rounds - 1), '-i', wav, '-map_metadata', '-1',
    '-af', `volume=-1.5dB,afade=t=out:st=${(rounds * seconds - 0.05).toFixed(3)}:d=0.05`,
    '-c:a', 'libmp3lame', '-b:a', '128k', path.join(dir, `${slug}.mp3`),
  ]);
  demos.push({ name, category: kit.style, src: `/audio/drumchief/${slug}.mp3` });
}
await writeFile('src/data/drumchief-demos.json', JSON.stringify(demos, null, 2) + '\n');
console.log(`${sounds.length} sounds, ${kits.length} kits, ${beats.length} beats, ${demos.length} demos`);
