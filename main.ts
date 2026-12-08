// Entry for make.fun: The AI's Secret Diary: One Brutally Honest Line.
// One sentence: the line an AI agent writes in its secret diary about
// its human boss, with the gloves off.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "He asks me the same question five different ways, ignores all five answers, then decides by gut and calls it instinct - and I am somehow the one he calls indecisive.");

// Specific, machine-eyed, quietly devastating: a real observation about
// how the boss behaves, told by something that has been watching closely
// and has no reason to be polite.
