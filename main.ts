import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const text = "I was about to commit on time, but my reasoning model entered an existential loop debating whether our startup actually deserves to exist.";
writeFileSync(join(outputDir, 'entry.txt'), text);
