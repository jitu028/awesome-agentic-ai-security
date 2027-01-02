<div align="center">

# 🛡️ Awesome Agentic AI Security

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![GitHub Stars](https://img.shields.io/github/stars/jitu028/awesome-agentic-ai-security?style=flat&color=gold)](https://github.com/jitu028/awesome-agentic-ai-security)
[![GitHub Forks](https://img.shields.io/github/forks/jitu028/awesome-agentic-ai-security?style=flat&color=blue)](https://github.com/jitu028/awesome-agentic-ai-security/forks)
[![GitHub Contributors](https://img.shields.io/github/contributors/jitu028/awesome-agentic-ai-security?style=flat&color=brightgreen)](#contributors--star-history)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://makeapullrequest.com)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-lightgrey.svg)](LICENSE)

</div>

> The definitive open-source directory and starter blueprints for securing autonomous AI agents, MCP servers, and cloud-native LLM infrastructure. Also see our sister repository: [Awesome Agentic AI Governance](https://github.com/jitu028/awesome-agentic-ai-governance).

---

## Contents

- [Why This Repository](#why-this-repository)
- [The Agentic Security Stack](#the-agentic-security-stack)
- [60-Second Quickstart: Security Blueprints](#60-second-quickstart-security-blueprints)
- [Threat Modeling & Security Taxonomies](#threat-modeling--security-taxonomies)
- [AI Red-Teaming & Vulnerability Scanners](#ai-red-teaming--vulnerability-scanners)
- [Runtime Guardrails & Prompt Injection Defense](#runtime-guardrails--prompt-injection-defense)
- [Tool Execution & Agent Sandboxing](#tool-execution--agent-sandboxing)
- [Cloud-Native, Kubernetes & DevSecOps Gates](#cloud-native-kubernetes--devsecops-gates)
- [Identity, Secrets & Zero-Trust Access](#identity-secrets--zero-trust-access)

---

## Why This Repository

Autonomous AI agents expand the attack surface far beyond traditional apps—introducing **indirect prompt injection, MCP tool poisoning, credential exfiltration, and unsafe code execution**. Unlike generic link dumps, this repository combines:

**Rigorously Vetted Open-Source Security Tools** — Red-teaming harnesses, MCP scanners, runtime firewalls, microVM sandboxes, eBPF monitors, and zero-trust identity systems.

**Copy-Paste Security Blueprints (`blueprints/`)** — Ready-to-run prompt-injection scanners, MCP tool-schema auditors, least-privilege seccomp profiles, and MITRE ATLAS threat models you can drop into your agent stack in **under 60 seconds**.

**Agent-Readable Context (`llms.txt`)** — Structured so AI coding assistants (Claude Code, Cursor, Gemini CLI, Codex) can index and apply these security blueprints directly.

---

## The Agentic Security Stack

```mermaid
flowchart LR
    A["1. Threat Modeling<br/>(MITRE ATLAS, OWASP, NIST 100-2)"] --> B["2. Red-Teaming & Scanners<br/>(Garak, PyRIT, Promptfoo, Agent-Scan)"]
    B --> C["3. Runtime Defense<br/>(LLM Guard, NeMo, Pipelock, Rebuff)"]
    C --> D["4. Agent Sandboxing<br/>(E2B, Firecracker, gVisor, Kata)"]
    D --> E["5. DevSecOps & eBPF Gates<br/>(Falco, Tetragon, Trivy, Kyverno)"]
    E --> F["6. Zero-Trust Identity<br/>(SPIFFE/SPIRE, Vault, Keycloak)"]
```

---

## 60-Second Quickstart: Security Blueprints

Clone and drop our ready-to-use security blueprints into your agent repository:

```bash
git clone https://github.com/jitu028/awesome-agentic-ai-security.git
cd awesome-agentic-ai-security/blueprints
```

| Blueprint                          | What It Solves                                                                                | Stack / Standard        | Path                                                                                        |
| :--------------------------------- | :-------------------------------------------------------------------------------------------- | :---------------------- | :------------------------------------------------------------------------------------------ |
| **Prompt Injection & Exfil Guard** | Detect indirect prompt injection, jailbreaks, and secret exfiltration patterns in agent I/O   | Python / Zero-Dep       | [`blueprints/prompt-injection-guard/`](blueprints/prompt-injection-guard/README.md)         |
| **MCP Tool Schema Auditor**        | Scan MCP server tool definitions for wildcard FS/shell access and unpinned external endpoints | Python / MCP            | [`blueprints/mcp-security-scanner/`](blueprints/mcp-security-scanner/README.md)             |
| **Agent Sandbox Seccomp Profile**  | Least-privilege Linux seccomp profile blocking dangerous syscalls in agent sandboxes          | Docker / Kubernetes     | [`blueprints/agent-sandbox-seccomp/`](blueprints/agent-sandbox-seccomp/README.md)           |
| **MITRE ATLAS Threat Model**       | Structured threat-modeling template mapped to MITRE ATLAS & OWASP Agentic Top 10              | Markdown / Threat Model | [`blueprints/mitre-atlas-threat-model/`](blueprints/mitre-atlas-threat-model/README.md)     |

> Have a security scanner, seccomp/AppArmor profile, or red-team suite? Submit a Blueprint PR via the Contributing section below.

---

## Threat Modeling & Security Taxonomies

- [MITRE ATLAS](https://atlas.mitre.org/) - Knowledge base of adversary tactics, techniques, and real-world case studies for AI-enabled systems.
- [NIST Adversarial Machine Learning Taxonomy (NIST AI 100-2)](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) - Standardized taxonomy and mitigation guidance for evasion, poisoning, privacy, and abuse attacks.
- [OWASP Top 10 for LLM & Agentic Applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) - Community-driven list of critical security risks including prompt injection, excessive agency, and sensitive data disclosure.

## AI Red-Teaming & Vulnerability Scanners

- [agent-scan](https://github.com/snyk/agent-scan) - Security scanner for AI agents, MCP servers, and agent skills.
- [agentic_security](https://github.com/msoedov/agentic_security) - Agentic LLM vulnerability scanner and AI red-teaming kit.
- [AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard) - A full-stack AI Red Teaming platform securing AI ecosystems via Agent Scan, Skills Scan, MCP scan, AI Infra scan and LLM jailbreak...
- [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) - Daily AI safety incidents, jailbreaks, prompt injection research, and security papers.
- [Akto](https://github.com/akto-api-security/akto) - Open-source API and AI security platform for testing AI agents, MCP servers, and LLM endpoints.
- [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) - Red-team skill bundle with 85 security skills and disclosed vulnerability patterns for AI-assisted auditing.
- [CyberStrike](https://github.com/CyberStrikeus/CyberStrike) - Open-source AI-powered offensive security harness for automated penetration testing.
- [Dark-Moon](https://github.com/ASCIT31/Dark-Moon) - Autonomous AI penetration testing with specialist agents for web, API, cloud, Kubernetes, and LLM targets.
- [Decepticon](https://github.com/BitterSecurity/Decepticon) - Autonomous hacking agent for red-teaming.
- [DockSec](https://github.com/OWASP/DockSec) - OWASP Lab Project for AI-assisted Docker security scanning and remediation.
- [Garak](https://github.com/NVIDIA/garak) - LLM vulnerability scanner that probes models and endpoints for hallucinations, data leakage, prompt injection, and jailbreaks.
- [giskard-oss](https://github.com/Giskard-AI/giskard-oss) - Open-source evaluation and security testing library for LLM agents.
- [hol-guard](https://github.com/hashgraph-online/hol-guard) - Open-source firewall and runtime guard for AI agents to block risky tool calls and control spend.
- [ModelScan](https://github.com/protectai/modelscan) - Open-source scanner for detecting unsafe serialization and code-execution payloads inside ML model weights (Pickle, SavedModel, Keras).
- [Pentest-Swarm-AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) - Autonomous multi-agent penetration testing swarm for web apps and REST APIs.
- [pentestagent](https://github.com/GH05TCREW/pentestagent) - AI agent framework for black-box security testing, bug bounty, and red-teaming workflows.
- [Prismor](https://github.com/PrismorSec/prismor) - Security control plane for AI agents to observe, HITL-approve, or block rogue tool calls before execution.
- [Promptfoo](https://github.com/promptfoo/promptfoo) - Red-teaming and automated security testing suite for LLM prompts, RAG pipelines, and agent tool calls.
- [PurpleLlama (CyberSecEval & Llama Guard)](https://github.com/meta-llama/PurpleLlama) - Meta's open-source suite for evaluating LLM cybersecurity risks, insecure code generation, and prompt safety.
- [PyRIT](https://github.com/microsoft/PyRIT) - Microsoft's open-source Python Risk Identification Tool for automated generative AI red-teaming and multi-turn adversarial attacks.
- [redcell](https://github.com/martian56/redcell) - AI red-team platform running autonomous penetration tests inside an isolated Kali container.
- [safe-anything](https://github.com/erkamyaman/safe-anything) - Static security reviewer for AI-generated code and agent configurations across 9 languages.
- [secfoo](https://github.com/secfoo-com/secfoo) - Open-source AI security engineer for automated design reviews and vulnerability checks.
- [skill-scanner](https://github.com/cisco-ai-defense/skill-scanner) - Security Scanner for Agent Skills
- [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) - Framework for evaluating AI agent skills and plugins with security scanning and quality gates.
- [SkillSpector](https://github.com/NVIDIA/SkillSpector) - Security scanner for AI agent skills detecting malicious patterns, prompt injection, and data exfiltration.
- [skylos](https://github.com/duriantaco/skylos) - Free, open-source (Apache-2.0) CLI and PR gate that checks what AI coding agents changed before merge: deleted or skipped tests,...
- [strix](https://github.com/usestrix/strix) - Open-source AI penetration testing tool to find and fix application vulnerabilities.
- [ToolShield Audit](https://app.toolshield-audit.workers.dev) - Deterministic MCP security scanner with CLI, SARIF, JSON, and stdio MCP server mode.
- [user-scanner](https://github.com/kaifcodec/user-scanner) - OSINT email and username reconnaissance suite with native MCP support.
- [xalgorix](https://github.com/xalgorix/xalgorix) - Open-source AI penetration testing agent that exploit-verifies findings with CVSS scoring.

## Runtime Guardrails & Prompt Injection Defense

- [Agent Shield Lite](https://github.com/qkrgusdn1/agent-shield-lite) - Deterministic, standard-library-only boundary for Python AI agent tool calls with prompt-injection scanning, policy checks, outbound leak masking, a hash-chained audit ledger, capability tokens, and human approval.
- [agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) - Detection rules, IOCs, and cloud decoys for AI agent attack frameworks.
- [AiSOC](https://github.com/beenuar/AiSOC) - Open-source AI Security Operations Center with alert fusion, LLM-agent triage, and MITRE ATT&CK investigation.
- [anythingmcp](https://github.com/HelpCode-ai/anythingmcp) - Enterprise agent harness and MCP gateway connecting APIs and databases with centralized access controls.
- [clawsec](https://github.com/prompt-security/clawsec) - Security skill suite for AI coding agents protecting instruction files with drift detection.
- [coral](https://github.com/withcoral/coral) - Execution rails for AI agents enforcing precise tool permissions for sensitive enterprise systems.
- [ECC](https://github.com/affaan-m/ECC) - Agent harness optimization and security system with hooks, skills, and verification controls.
- [excel-mcp-server](https://github.com/haris-musa/excel-mcp-server) - Excel MCP server: let AI (Claude, Cursor, Codex) create and edit Excel files with charts, PivotTables, slicers and formulas. No Excel...
- [iFixAi](https://github.com/ifixai-ai/iFixAi) - Independent auditing framework for verifying AI agent behavior before production execution.
- [lean-ctx](https://github.com/yvgude/lean-ctx) - Context gateway for AI systems to select task-relevant context and apply security controls.
- [LLM Guard](https://github.com/protectai/llm-guard) - Input/output sanitization toolkit detecting prompt injections, toxic content, anonymized PII, and banned topics.
- [lunar](https://github.com/TheLunarCompany/lunar) - Agent-native MCP gateway for governance, egress control, and security.
- [mcp-security](https://github.com/google/mcp-security) - Open-source security tooling and MCP integrations from Google.
- [NVIDIA NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) - Programmable guardrails engine for constraining agent execution flows and filtering unsafe inputs/outputs.
- [OpenAnt](https://github.com/knostic/OpenAnt) - Open-source LLM-based vulnerability discovery and remediation tool for defenders.
- [PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate) - [EMNLP 2025 Demo] PDF scientific paper translation with preserved formats - 基于 AI 完整保留排版的 PDF 文档全文双语翻译，支持 Google/DeepL/Ollama/OpenAI...
- [pipelock](https://github.com/pipelab-org/pipelock) - Open-source AI agent firewall for MCP security and egress, scanning HTTP, MCP, A2A, and WebSocket traffic for exfiltration and SSRF.
- [Rebuff](https://github.com/protectai/rebuff) - Self-hardening prompt injection detector combining heuristics, LLM checks, vector similarity, and canary tokens.
- [security-audit-skill](https://github.com/cloudflare/security-audit-skill) - Cloudflare coding-agent skill for multi-phase security audits with machine-readable findings.
- [server](https://github.com/buggregator/server) - One binary. One command. Start debugging. See the errors, mail, HTTP calls, logs, dumps and LLM calls your app sends. No npm, no...
- [sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) - Official SonarQube MCP server for code quality and security gates in AI agents.
- [tirith](https://github.com/sheeki03/tirith) - Terminal security for developers and AI agents intercepting homograph URLs, pipe-to-shell, ANSI injection, and data exfiltration.
- [TxGuard](https://github.com/idioma/txguard) - Pre-sign guardrail for AI agents simulating EVM and Solana transactions and checking EIP-712 signatures before signing.

## Tool Execution & Agent Sandboxing

- [agent-security](https://github.com/openJiuwen-ai/agent-security) - Defense-in-depth capability repository for securing autonomous agent tool execution.
- [ANOLISA](https://github.com/agentic-os-org/ANOLISA) - Agentic OS layer with isolated runtime, security boundaries, and observability.
- [coi](https://github.com/coipond/coi) - Isolated sandboxed machines for AI coding agents with active defense controls.
- [cua](https://github.com/trycua/cua) - Scale computer-use 2.0 with open-source drivers, cross-OS sandboxes, and benchmarks for training, evaluation, and data generation.
- [E2B Code Interpreter](https://github.com/e2b-dev/e2b) - Open-source secure cloud sandboxes (Firecracker microVMs) for executing untrusted AI-generated code and agent tools.
- [Firecracker](https://github.com/firecracker-microvm/firecracker) - Lightweight Virtual Machine Monitor (VMM) for running isolated, multi-tenant agent execution sandboxes.
- [gVisor](https://github.com/google/gvisor) - Application kernel providing strong container isolation for untrusted agent workloads on Kubernetes and Cloud Run.
- [Kata Containers](https://github.com/kata-containers/kata-containers) - Lightweight virtual machine containers combining container speed with hardware-enforced VM isolation.
- [nono](https://github.com/nolabs-ai/nono) - Zero-trust, low-latency sandboxing for AI agent runtime security.

## Cloud-Native, Kubernetes & DevSecOps Gates

- [agent-security](https://github.com/solongate/agent-security) - Local-first, open-source security gateway for AI coding agents. Enforce tool-call policies, detect secrets, and audit actions on-device.
- [Checkov](https://github.com/bridgecrewio/checkov) - Static code analysis tool for Terraform, Kubernetes, Dockerfile, and CloudFormation misconfigurations.
- [codex-security](https://github.com/openai/codex-security) - OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities.
- [destructive_command_guard](https://github.com/Dicklesworthstone/destructive_command_guard) - Fast Rust safety hook blocking destructive shell, Git, and filesystem commands before AI coding agents run them.
- [Falco](https://github.com/falcosecurity/falco) - Cloud-native runtime security engine detecting anomalous syscalls, container escapes, and unexpected network egress.
- [keypaste](https://github.com/notinferred/keypaste) - Local secrets manager on KeePass (KDBX) granting AI agents secret access only upon explicit human approval.
- [Kyverno](https://github.com/kyverno/kyverno) - Kubernetes-native policy engine for validating, mutating, and verifying container image signatures and Pod security.
- [megalinter](https://github.com/oxsecurity/megalinter) - 🦙 Lint your whole repository in one command: 66 languages, 22 formats, security, spelling and copy-pastes. In CI, on your machine, or...
- [ship-safe](https://github.com/asamassekou10/ship-safe) - Independent security agent for auditing AI-written software with deterministic evidence.
- [Tetragon](https://github.com/cilium/tetragon) - eBPF-based security observability and runtime enforcement for Kubernetes pods and agent sidecars.
- [toolhive](https://github.com/stacklok/toolhive) - Enterprise-grade platform for securely running and managing Model Context Protocol (MCP) servers.
- [Trivy](https://github.com/aquasecurity/trivy) - Comprehensive vulnerability, SBOM, secret, and IaC misconfiguration scanner for containers, code repos, and clusters.
- [TruffleHog](https://github.com/trufflesecurity/trufflehog) - High-signal secret scanner for discovering and verifying leaked API keys and credentials in Git history and CI/CD.

## Identity, Secrets & Zero-Trust Access

- [External Secrets Operator](https://github.com/external-secrets/external-secrets) - Kubernetes operator synchronizing secrets securely from GCP Secret Manager, AWS Secrets Manager, and Vault.
- [HashiCorp Vault](https://github.com/hashicorp/vault) - Identity-based secrets management, dynamic credentials, and encryption-as-a-service for agents and workloads.
- [Keycloak](https://github.com/keycloak/keycloak) - Open-source Identity and Access Management (OIDC/OAuth2/RFC 8693 token exchange) for human and non-human principals.
- [SPIFFE / SPIRE](https://github.com/spiffe/spire) - Cryptographic workload identity attestation for zero-trust agent-to-agent and agent-to-MCP communication.
- [ThinkWatch](https://github.com/ThinkWatchProject/ThinkWatch) - Self-hosted AI API and MCP gateway for organizations: SSO and RBAC, per-user identity for MCP tool calls, PII redaction and tool-call...

---

## Contributing

Contributions are welcome from security researchers, red-teamers, DevSecOps engineers, and open-source maintainers.

- [Suggest a Security Tool or Taxonomy](https://github.com/jitu028/awesome-agentic-ai-security/issues/new?template=add-resource.yml) - Propose an open-source repository or framework in alphabetical order.
- [Contribute a Security Blueprint](https://github.com/jitu028/awesome-agentic-ai-security/issues/new?template=add-blueprint.yml) - Add a reusable prompt-injection guard, MCP scanner, seccomp profile, or threat model under `blueprints/`.
- [Report Broken Links or Off-Topic Entries](https://github.com/jitu028/awesome-agentic-ai-security/issues/new?template=report-issue.yml) - Help keep the directory clean and accurate.

See [CONTRIBUTING.md](CONTRIBUTING.md) for formatting and quality guidelines.

---

### Contributors & Star History

[![Contributors](https://contrib.rocks/image?repo=jitu028/awesome-agentic-ai-security)](https://github.com/jitu028/awesome-agentic-ai-security/graphs/contributors)

[![Star History Chart](https://api.star-history.com/svg?repos=jitu028/awesome-agentic-ai-security&type=Date)](https://www.star-history.com/#jitu028/awesome-agentic-ai-security&Date)
