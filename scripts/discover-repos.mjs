#!/usr/bin/env node

/**
 * Daily Automated Open-Source Repository Discovery (`scripts/discover-repos.mjs`)
 * ------------------------------------------------------------------------------
 * Queries the GitHub Search API for newly active, high-signal open-source repos
 * matching Agentic AI Governance or Agentic AI Security, filters out duplicates,
 * forks, archived, and unlicensed repos, and inserts top candidates alphabetically
 * into `README.md` so GitHub Actions can raise a PR for human review.
 */

import fs from 'fs';
import path from 'path';

const MODE = process.env.DISCOVERY_MODE || 'governance';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';
const MIN_STARS = parseInt(process.env.MIN_STARS || '80', 10);
const MAX_NEW_PER_RUN = parseInt(process.env.MAX_NEW_PER_RUN || '5', 10);

const README_PATH = path.resolve('README.md');
const IGNORED_PATH = path.resolve('.github/ignored-repos.txt');
const PR_BODY_PATH = '/tmp/discovery-pr-body.md';

const QUERIES =
  MODE === 'security'
    ? [
        '(ai-security OR llm-security OR agent-security) stars:>=80 archived:false fork:false',
        '(prompt-injection OR mcp-security OR ai-red-teaming) stars:>=80 archived:false fork:false',
        '(sandbox OR devsecops OR model-security) (ai OR llm OR agent) stars:>=80 archived:false fork:false',
      ]
    : [
        '(ai-governance OR agent-governance OR llm-guardrails OR ai-compliance) stars:>=80 archived:false fork:false',
        '(llm-evaluation OR agent-evaluation OR ai-observability OR llm-tracing) stars:>=80 archived:false fork:false',
      ];

const RELEVANCE_REGEX =
  MODE === 'security'
    ? /security|red.?team|pentest|prompt.?injection|jailbreak|sandbox|zero.?trust|guardrail|scanner|vulnerability|adversarial|mcp|ebpf|falco|trivy|secret|exfiltrat/i
    : /governance|policy|guardrail|compliance|audit|lineage|provenance|eval|benchmark|observab|trace|telemetry|privacy|pii|redact|identity|spiffe|cedar|opa|rego|rbac|rebac|risk|safety|trust|gateway/i;

const EXCLUDE_REGEX =
  /video.?edit|clipping|game.?agent|spy.?satellite|geopolitics|music|podcast|notepad|css|design.?vocabulary|diffusion|求\s*Star|破甲/i;

function isRelevant(repo) {
  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`;
  return RELEVANCE_REGEX.test(text) && !EXCLUDE_REGEX.test(text);
}

function pickSection(repo, mode) {
  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
  if (mode === 'security') {
    if (/red.?team|scanner|adversarial|garak|pyrit|modelscan|ctf/.test(text)) {
      return '## AI Red-Teaming & Vulnerability Scanners';
    }
    if (/sandbox|microvm|firecracker|gvisor|kata|isolat/.test(text)) {
      return '## Tool Execution & Agent Sandboxing';
    }
    if (/kubernetes|k8s|terraform|iac|devsecops|ebpf|falco|trivy|secret/.test(text)) {
      return '## Cloud-Native, Kubernetes & DevSecOps Gates';
    }
    if (/vault|identity|oidc|oauth|spiffe|auth|zero.?trust/.test(text)) {
      return '## Identity, Secrets & Zero-Trust Access';
    }
    return '## Runtime Guardrails & Prompt Injection Defense';
  }

  if (/policy|cedar|opa|rego|identity|spiffe|rbac|rebac|auth/.test(text)) {
    return '## Agent Identity & Policy-as-Code';
  }
  if (/eval|benchmark|ragas|deepeval|test|judge|score/.test(text)) {
    return '## Agent Evaluation & Reliability';
  }
  if (/lineage|privacy|pii|presidio|redaction|gdpr|dpdp/.test(text)) {
    return '## Data Lineage, Grounding & Privacy';
  }
  if (/observab|trace|otel|telemetry|audit|monitor|langfuse/.test(text)) {
    return '## Observability, Tracing & Audit';
  }
  return '## Runtime Guardrails & Governance SDKs';
}

async function searchGitHub(query) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'AwesomeAgenticDiscoveryBot/1.0',
  };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;

  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=20`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub Search API HTTP ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  return data.items || [];
}

function sanitizeDescription(desc) {
  const cleaned = (desc || 'Open-source tool for agentic AI systems.')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[|]/g, '-')
    .trim();
  if (cleaned.length <= 140) return cleaned;
  const truncated = cleaned.slice(0, 137);
  const lastSpace = truncated.lastIndexOf(' ');
  return `${lastSpace > 80 ? truncated.slice(0, lastSpace) : truncated}...`;
}

function insertAlphabetically(readme, sectionHeading, bulletLine, displayName) {
  const lines = readme.split('\n');
  const startIdx = lines.findIndex((l) => l.trim() === sectionHeading);
  if (startIdx === -1) return readme;

  let endIdx = lines.length;
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (lines[i].startsWith('## ') || lines[i].startsWith('---')) {
      endIdx = i;
      break;
    }
  }

  const bulletIndices = [];
  for (let i = startIdx + 1; i < endIdx; i++) {
    if (lines[i].startsWith('- [')) bulletIndices.push(i);
  }

  let insertAt = endIdx;
  for (const idx of bulletIndices) {
    const match = lines[idx].match(/^- \[([^\]]+)\]/);
    const existingName = match ? match[1].toLowerCase() : '';
    if (displayName.toLowerCase() < existingName) {
      insertAt = idx;
      break;
    }
    insertAt = idx + 1;
  }

  lines.splice(insertAt, 0, bulletLine);
  return lines.join('\n');
}

async function main() {
  let readme = fs.readFileSync(README_PATH, 'utf8');
  const existingUrls = new Set(
    [...readme.matchAll(/https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/gi)].map((m) =>
      m[0].toLowerCase().replace(/\/$/, '')
    )
  );

  const ignored = new Set();
  if (fs.existsSync(IGNORED_PATH)) {
    for (const line of fs.readFileSync(IGNORED_PATH, 'utf8').split('\n')) {
      const trimmed = line.trim().toLowerCase();
      if (trimmed && !trimmed.startsWith('#')) ignored.add(trimmed);
    }
  }

  const candidateMap = new Map();
  for (const q of QUERIES) {
    const items = await searchGitHub(q);
    for (const repo of items) {
      const url = (repo.html_url || '').toLowerCase().replace(/\/$/, '');
      if (
        !url ||
        existingUrls.has(url) ||
        ignored.has(url) ||
        ignored.has(repo.full_name.toLowerCase()) ||
        repo.fork ||
        repo.archived ||
        !repo.license ||
        (repo.stargazers_count || 0) < MIN_STARS ||
        /awesome-/i.test(repo.name) ||
        !isRelevant(repo)
      ) {
        continue;
      }
      candidateMap.set(url, repo);
    }
  }

  const selected = Array.from(candidateMap.values())
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, MAX_NEW_PER_RUN);

  if (selected.length === 0) {
    console.log('ℹ️  No new qualifying repositories discovered today.');
    return;
  }

  const prRows = [];
  for (const repo of selected) {
    const section = pickSection(repo, MODE);
    const desc = sanitizeDescription(repo.description);
    const bullet = `- [${repo.name}](${repo.html_url}) - ${desc}`;
    readme = insertAlphabetically(readme, section, bullet, repo.name);
    prRows.push(
      `| [${repo.full_name}](${repo.html_url}) | ⭐ ${repo.stargazers_count} | ${repo.license?.spdx_id || 'Open Source'} | ${section.replace('## ', '')} | ${desc} |`
    );
  }

  fs.writeFileSync(README_PATH, readme, 'utf8');

  const prBody = [
    `## 🤖 Daily Open-Source Repository Discovery (${new Date().toISOString().slice(0, 10)})`,
    '',
    `Automatically discovered **${selected.length}** active open-source repositories (\`>= ${MIN_STARS} stars\`, non-fork, licensed) for human review:`,
    '',
    '| Repository | Stars | License | Target Section | Description |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...prRows,
    '',
    '> **Reviewer Tip**: Remove any unwanted lines before merging, or add rejected `owner/repo` slugs to `.github/ignored-repos.txt` so they are not re-suggested.',
  ].join('\n');

  fs.writeFileSync(PR_BODY_PATH, prBody, 'utf8');
  console.log(`✅ Added ${selected.length} candidate repositories to README.md for PR review.`);
}

main().catch((err) => {
  console.error('❌ Discovery failed:', err);
  process.exit(1);
});
