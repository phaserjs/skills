//  Copies the skills from a Phaser checkout into this repo, and rebuilds the
//  list of skills in the README from the Phaser skills index.
//
//  Usage: node scripts/sync.mjs [path to the phaser repo]
//  The path defaults to ../phaser, beside this repo.

import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const phaser = resolve(root, process.argv[2] ?? '../phaser');
const source = join(phaser, 'skills');
const target = join(root, 'skills');

const fail = (message) =>
{
    console.error(message);
    process.exit(1);
};

if (!existsSync(join(source, 'phaser4-core', 'SKILL.md')))
{
    fail(`No Phaser skills found in ${source}`);
}

const version = JSON.parse(readFileSync(join(phaser, 'package.json'), 'utf8')).version;

const names = readdirSync(source, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(source, entry.name, 'SKILL.md')))
    .map((entry) => entry.name)
    .sort();

//  Every skill must be stamped with the version of Phaser it's copied from.

const stale = names.filter((name) =>
{
    const skill = readFileSync(join(source, name, 'SKILL.md'), 'utf8');

    return !skill.includes(`phaser-version: "${version}"`);
});

if (stale.length > 0)
{
    fail(`These skills aren't stamped with phaser-version "${version}": ${stale.join(', ')}`);
}

//  The README's list of skills comes from the "## The skills" section of the
//  Phaser skills index, with its links moved into the skills folder.

const index = readFileSync(join(source, 'README.md'), 'utf8');
const start = index.indexOf('## The skills');

if (start === -1)
{
    fail('No "## The skills" section in the Phaser skills index');
}

const end = index.indexOf('\n## ', start + 1);

const list = index
    .slice(start, end === -1 ? undefined : end)
    .replace('## The skills', '')
    .replace(/\]\(([\w-]+)\/SKILL\.md\)/g, '](skills/$1/SKILL.md)')
    .trim();

const missing = names.filter((name) => !list.includes(`](skills/${name}/SKILL.md)`));

if (missing.length > 0)
{
    fail(`These skills aren't in the Phaser skills index: ${missing.join(', ')}`);
}

//  The Antigravity plugin manifest has the Phaser version too.

const pluginPath = join(root, 'plugin.json');
const plugin = readFileSync(pluginPath, 'utf8');

if (!(/"version": "[^"]*"/).test(plugin))
{
    fail('No "version" in plugin.json');
}

writeFileSync(pluginPath, plugin.replace(/"version": "[^"]*"/, `"version": "${version}"`));

const readmePath = join(root, 'README.md');
let readme = readFileSync(readmePath, 'utf8');

readme = readme.replace(
    /<!-- skills:start -->[\s\S]*<!-- skills:end -->/,
    `<!-- skills:start -->\n\n${list}\n\n<!-- skills:end -->`
);

readme = readme.replace(/\*\*Phaser \d+\.\d+\.\d+[^*]*\*\*/g, `**Phaser ${version}**`);
readme = readme.replace(/phaser\.io\/skills\/v\d+\.\d+\.\d+[\w.-]*/g, `phaser.io/skills/v${version}`);

writeFileSync(readmePath, readme);

//  Replace the skills folder, skipping hidden files such as .DS_Store.

rmSync(target, { recursive: true, force: true });

for (const name of names)
{
    cpSync(join(source, name), join(target, name), {
        recursive: true,
        filter: (path) => !basename(path).startsWith('.')
    });
}

console.log(`Copied ${names.length} skills from Phaser ${version}.`);
console.log('');
console.log('Check the diff, then:');
console.log('');
console.log('git add README.md plugin.json skills');
console.log(`git commit -m "Skills for Phaser ${version}"`);
console.log(`git tag v${version}`);
console.log(`git push origin main v${version}`);
