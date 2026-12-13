import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const revision = process.env.CLOUDCI_GIT_COMMIT
  ?? process.env.GIT_COMMIT
  ?? execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

if (!/^[0-9a-f]{40}$/.test(revision)) {
  throw new Error('Expected the full Git SHA of the checked-out release');
}

writeFileSync(new URL('../.release', import.meta.url), revision + '\n');
