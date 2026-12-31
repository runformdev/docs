import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const TARGET_DIR = process.argv[2] || 'dist';
const TEXT_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.txt', '.yaml', '.yml', '.json', '.xml', '.svg', '.md', '.mdx']);

// Generic public-copy guardrails (keep real internal names out of public repos)
const FORBIDDEN_PATTERNS = [
  { name: 'host-id', re: /(?<![a-z0-9-])[a-z]+-[a-z]{2,3}-[0-9]{2}(?![a-z0-9-])/gi },
  { name: 'capacity-ratio', re: /\b[0-9]+\/[0-9]+\s+[a-z ]*(?:warm|slots)\b/gi },
  { name: 'reserved-pct', re: /\b[0-9]+%\s+reserved\b/gi },
  { name: 'nonprod-env', re: /\bstaging-(?:api|mcp)\b/gi },
  { name: 'health-endpoint', re: /\/healthz\b/gi },
  { name: 'bare-metal', re: /\bbare[- ]metal\b/gi },
  { name: 'db-engine', re: /\bpostgres(?:ql)?\b/gi },
  { name: 'internal-pkg', re: /\binternal\/[a-z]+\b/gi },
  { name: 'link-local-ip', re: /\b169\.254\.[0-9.]+\b/g },
  { name: 'pre-warmed', re: /\bpre-?warm(?:ed|ing)?\b/gi },
  { name: 'cold-boot-claim', re: /\b0\s*ms\s+cold\s+boot\b/gi },
];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'pagefind' || entry === 'node_modules' || entry === '.git') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full, files);
    } else if (TEXT_EXTS.has(extname(entry).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(TARGET_DIR);
const violations = [];

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  for (const { name, re } of FORBIDDEN_PATTERNS) {
    re.lastIndex = 0;
    let match;
    while ((match = re.exec(content)) !== null) {
      const start = Math.max(0, match.index - 24);
      const end = Math.min(content.length, match.index + match[0].length + 24);
      const snippet = content.slice(start, end).replace(/\s+/g, ' ');
      violations.push({ file, rule: name, match: match[0], snippet });
    }
  }
}

if (violations.length > 0) {
  console.error(`Public copy check failed with ${violations.length} violation(s) in ${TARGET_DIR}:`);
  for (const v of violations) {
    console.error(`  [${v.rule}] ${v.file}: "${v.match}" (...${v.snippet}...)`);
  }
  process.exit(1);
}

console.log(`Public copy check passed (${files.length} files scanned in ${TARGET_DIR}, 0 violations).`);
