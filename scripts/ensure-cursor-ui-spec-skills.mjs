import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsDirectory = path.join(repositoryRoot, '.cursor', 'skills');
const canonicalSkillsRoot = path.join(
  repositoryRoot,
  'projects',
  'ngx-smz-ui-spec',
  'docs',
  'references',
  'skills',
);

const skillFolderNames = ['spec-generation', 'builder-code'];

function removeExistingLink(linkPath) {
  if (!fs.existsSync(linkPath)) {
    return;
  }

  const statistics = fs.lstatSync(linkPath);

  if (statistics.isSymbolicLink() || statistics.isDirectory()) {
    fs.rmSync(linkPath, { recursive: true, force: true });
  }
}

function ensureSkillLink(skillFolderName) {
  const targetPath = path.join(canonicalSkillsRoot, skillFolderName);
  const linkPath = path.join(skillsDirectory, skillFolderName);

  if (!fs.existsSync(targetPath)) {
    throw new Error(`Missing canonical skill folder: ${targetPath}`);
  }

  if (fs.existsSync(linkPath)) {
    const statistics = fs.lstatSync(linkPath);

    if (statistics.isSymbolicLink()) {
      const resolvedTarget = fs.realpathSync(linkPath);

      if (path.resolve(resolvedTarget) === path.resolve(targetPath)) {
        return;
      }
    }
  }

  removeExistingLink(linkPath);

  const linkType = process.platform === 'win32' ? 'junction' : 'dir';

  fs.symlinkSync(targetPath, linkPath, linkType);
}

fs.mkdirSync(skillsDirectory, { recursive: true });

for (const skillFolderName of skillFolderNames) {
  ensureSkillLink(skillFolderName);
}
