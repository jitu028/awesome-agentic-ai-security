# Awesome Agentic AI Security [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md) [![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-lightgrey.svg)](LICENSE)

> A curated, community-driven list of open-source tools, red-teaming frameworks, runtime defenses, sandboxes, MCP security controls, and DevSecOps scanners for **securing autonomous AI agents, LLM pipelines, and cloud-native infrastructure**.

Contributions are warmly welcome! Please read the [Contribution Guidelines](CONTRIBUTING.md) or [submit a resource via Issue/PR](https://github.com/jitu028/awesome-agentic-ai-security/issues/new?template=add-resource.yml).

---

## Contents

- [Threat Modeling & Security Taxonomies](#threat-modeling--security-taxonomies)
- [AI Red-Teaming & Vulnerability Scanners](#ai-red-teaming--vulnerability-scanners)
- [Runtime Guardrails & Prompt Injection Defense](#runtime-guardrails--prompt-injection-defense)
- [Tool Execution & Agent Sandboxing](#tool-execution--agent-sandboxing)
- [Cloud-Native, Kubernetes & DevSecOps Gates](#cloud-native-kubernetes--devsecops-gates)
- [Identity, Secrets & Zero-Trust Access](#identity-secrets--zero-trust-access)

---

## Threat Modeling & Security Taxonomies

- [MITRE ATLAS](https://atlas.mitre.org/) — Knowledge base of adversary tactics, techniques, and real-world case studies for AI-enabled systems.
- [NIST Adversarial Machine Learning Taxonomy (NIST AI 100-2)](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) — Standardized taxonomy and mitigation guidance for evasion, poisoning, privacy, and abuse attacks.
- [OWASP Top 10 for LLM & Agentic Applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) — Community-driven list of critical security risks including prompt injection, excessive agency, and sensitive data disclosure.

## AI Red-Teaming & Vulnerability Scanners

- [agent-scan](https://github.com/snyk/agent-scan) — Security scanner for AI agents, MCP servers and agent skills.
- [agentic_security](https://github.com/msoedov/agentic_security) — Agentic LLM Vulnerability Scanner / AI red teaming kit 🧪
- [AISafetyHot](https://github.com/wuyoscar/AISafetyHot) — AI Safety HOT: daily AI safety news, papers and incidents in one place — jailbreaks, prompt injection, alignment, evals, governance. Website
- [akto](https://github.com/akto-api-security/akto) — Akto is the fastest growing AI Security platform for your teams to secure AI agents, MCPs, LLMs, Agent skills, Gen AI apps in your organizat
- [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) — A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated 
- [CyberStrike](https://github.com/CyberStrikeus/CyberStrike) — Open-source AI-powered offensive security harness for automated penetration testing.
- [Dark-Moon](https://github.com/ASCIT31/Dark-Moon) — Open-source autonomous AI penetration testing: 50 specialist agents for web, API, cloud, Active Directory, Kubernetes, CI/CD and AI/LLM, wit
- [DockSec](https://github.com/OWASP/DockSec) — AI-powered Docker security scanner that explains vulnerabilities in plain English. An OWASP Lab Project.
- [dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) — 正版dsh-purge DeepSeek Harness 破甲 ：默认提示词面向国模，原小码酱，完整开放版，无付费墙，技能库与知识库全含，免费公开。Jailbreak for every model — swap prompts per model. 求 Star 收藏 ⭐
- [Garak](https://github.com/NVIDIA/garak) — LLM vulnerability scanner that probes models and endpoints for hallucinations, data leakage, prompt injection, and jailbreaks.
- [giskard-oss](https://github.com/Giskard-AI/giskard-oss) — 🐢 Open-Source Evaluation & Testing library for LLM Agents
- [hol-guard](https://github.com/hashgraph-online/hol-guard) — Save up to 70% on your token spend and secure your AI Agent with an open-source antivirus and firewall for AI agents: block risky tools, sec
- [ModelScan](https://github.com/protectai/modelscan) — Open-source scanner for detecting unsafe serialization and code-execution payloads inside ML model weights (Pickle, SavedModel, Keras).
- [Pentest-Swarm-AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) — Open-source autonomous AI pentester (the open-source XBOW alternative). A swarm of recon, exploit and report agents tests web apps and REST/
- [pentestagent](https://github.com/GH05TCREW/pentestagent) — PentestAgent is an AI agent framework for black-box security testing, supporting bug bounty, red-team, and penetration testing workflows.
- [prismor](https://github.com/PrismorSec/prismor) — Control plane for AI agents. Make agents take secure decisions. Observe or HITL approve or Block rogue tool calls before it executes: secret
- [Promptfoo](https://github.com/promptfoo/promptfoo) — Red-teaming and automated security testing suite for LLM prompts, RAG pipelines, and agent tool calls.
- [PurpleLlama (CyberSecEval & Llama Guard)](https://github.com/meta-llama/PurpleLlama) — Meta's open-source suite for evaluating LLM cybersecurity risks, insecure code generation, and prompt safety.
- [PyRIT](https://github.com/Azure/PyRIT) — Microsoft's Python Risk Identification Tool for automated generative AI red-teaming and multi-turn adversarial probing.
- [PyRIT](https://github.com/microsoft/PyRIT) — Open-source AI red teaming toolkit from Microsoft. Test generative AI systems with automated scans, adaptive multi-turn attacks, and a web U
- [redcell](https://github.com/martian56/redcell) — AI red-team platform. Autonomous LLM agents run a penetration test end to end inside a Kali container and write the report. LangGraph plan/a
- [safe-anything](https://github.com/erkamyaman/safe-anything) — Find the holes before someone else does. A security reviewer for your code and your AI agent: 110 rules · 9 languages · 15 lockfile formats 
- [secfoo](https://github.com/secfoo-com/secfoo) — The open-source cybersecurity digital worker: an AI security engineer for developers, citizen developers and security teams. Design review, 
- [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) — Multi-tier framework for evaluating AI agent skills and plugins with quality gates, security scanning, harness compatibility checks, semanti
- [SkillSpector](https://github.com/NVIDIA/SkillSpector) — Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, security risks, prompt injection, data exfiltration, and s
- [strix](https://github.com/usestrix/strix) — Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- [ToolShield Audit](https://app.toolshield-audit.workers.dev) ([npm](https://www.npmjs.com/package/toolshield-audit)) — Deterministic MCP security scanner with CLI, SARIF, JSON, and stdio MCP server mode.
- [user-scanner](https://github.com/kaifcodec/user-scanner) — 🕵️‍♂️ (2-in-1) Email & Username OSINT suite featuring native MCP support for deep data extraction just from a single Email/Username. Analyz
- [xalgorix](https://github.com/xalgorix/xalgorix) — Open-source AI penetration testing agent that exploit-verifies every finding. Autonomous 22-phase pentests of web apps & APIs with CVSS-scor

## Runtime Guardrails & Prompt Injection Defense

- [agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) — The cross-harness, self-improving memory layer for AI agents. Join our community: https://discord.com/invite/zdNChS2fBu
- [agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) — Detection rules, IOCs and randomized cloud decoys for AI agent attack frameworks: ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI, Strix, He
- [AiSOC](https://github.com/beenuar/AiSOC) — Open-source AI Security Operations Center: alert fusion, LLM-agent triage, MITRE ATT&CK investigation, and a replayable decision ledger for 
- [anythingmcp](https://github.com/HelpCode-ai/anythingmcp) — Enterprise Agent Harness & MCP Gateway: connect APIs, databases, file servers and 600+ connectors (SAP, Odoo, Etsy…) to Claude, ChatGPT, Mic
- [claude-code-ultimate-guide](https://github.com/FlorianBruniaux/claude-code-ultimate-guide) — The most comprehensive Claude Code guide: agentic workflows, hooks, skills, MCP servers, quizzes, and production-ready templates. 430K+ line
- [clawsec](https://github.com/prompt-security/clawsec) — A complete security skill suite for OpenClaw, Hermes, PicoClaw and NanoClaw agents (and variants). Protect your SOUL.md (etc') with drift de
- [coral](https://github.com/withcoral/coral) — Execution rails for agents. Equip your AI to work with sensitive enterprise systems. Give agents precise permissions and custom tools that w
- [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) — dsh-purge Community · DeepSeek Harness 社区维护版：宿主兼容、状态诊断、提示词管理、更新与本机备份回滚。基于小杨 / YuJunZhiXue 的 dsh-purge。
- [ECC](https://github.com/affaan-m/ECC) — The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Code
- [iFixAi](https://github.com/ifixai-ai/iFixAi) — Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the age
- [lean-ctx](https://github.com/yvgude/lean-ctx) — LeanCTX is the Context Gateway for AI Systems. Select task-relevant context, apply supported controls, connect local knowledge and inspect r
- [LLM Guard](https://github.com/protectai/llm-guard) — Input/output sanitization toolkit detecting prompt injections, toxic content, anonymized PII, and banned topics.
- [lunar](https://github.com/TheLunarCompany/lunar) — lunar.dev: Agent native MCP Gateway for governance and security
- [mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) — This open-source curriculum introduces the fundamentals of Model Context Protocol (MCP) through real-world, cross-language examples in .NET,
- [mcp-security](https://github.com/google/mcp-security) — Open-source tool for agentic AI systems.
- [nasiko](https://github.com/Nasiko-Labs/nasiko) — The Open Runtime for AI Agents
- [NVIDIA NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) — Programmable guardrails engine for constraining agent execution flows and filtering unsafe inputs/outputs.
- [OpenAnt](https://github.com/knostic/OpenAnt) — OpenAnt from Knostic is the leading open source LLM-based vulnerability discovery and remediation product, helping defenders proactively fin
- [pipelock](https://github.com/pipelab-org/pipelock) — Open-source AI agent firewall for MCP security and agent egress. Scans mediated HTTP, MCP, A2A, and WebSocket traffic for exfiltration, SSRF
- [powercontext](https://github.com/oceanbase/powercontext) — A powerful context manager for AI agents and harnesses, Saving tokens(25% ~ 90%), Multi-agent collaboration, Self-improvement, Security(Trac
- [Rebuff](https://github.com/protectai/rebuff) — Self-hardening prompt injection detector combining heuristics, LLM checks, vector similarity, and canary tokens.
- [security-audit-skill](https://github.com/cloudflare/security-audit-skill) — A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings
- [sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) — Official SonarQube MCP Server for code quality and security in AI agents
- [squadra](https://github.com/dagoSte/squadra) — Coordinate Claude, Codex and Cursor windows with shared tasks, acknowledgements, prechecks, parallel tests, source-bound proofs and independ
- [testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules) — Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without cod
- [TxGuard](https://github.com/idioma/txguard) — Open-source pre-sign guardrail for AI agents that simulates unsigned EVM and Solana transactions, detects honeypot tokens and risky approvals, and checks EIP-712 signatures and x402 payment requests before signing.
- [tirith](https://github.com/sheeki03/tirith) — Terminal security for developers and AI agents. Intercepts homograph URLs, pipe-to-shell, ANSI injection, obfuscated payloads, data exfiltra

## Tool Execution & Agent Sandboxing

- [agent-security](https://github.com/openJiuwen-ai/agent-security) — agent-security is openJiuwen's defense-in-depth capability repository designed for agents. Through the coordination of multi-layered capabil
- [ANOLISA](https://github.com/agentic-os-org/ANOLISA) — ANOLISA (Agentic Nexus Operating Layer & Interface System Architecture) - Agentic OS with runtime, security, observability, and Tokenless re
- [coi](https://github.com/coipond/coi) — Give the agent a machine. Just not yours. Each AI coding agent gets its own isolated machine with root, Docker, and systemd - active defense
- [E2B Code Interpreter](https://github.com/e2b-dev/e2b) — Open-source secure cloud sandboxes (Firecracker microVMs) for executing untrusted AI-generated code and agent tools.
- [Firecracker](https://github.com/firecracker-microvm/firecracker) — Lightweight Virtual Machine Monitor (VMM) for running isolated, multi-tenant agent execution sandboxes.
- [gVisor](https://github.com/google/gvisor) — Application kernel providing strong container isolation for untrusted agent workloads on Kubernetes and Cloud Run.
- [Kata Containers](https://github.com/kata-containers/kata-containers) — Lightweight virtual machine containers combining container speed with hardware-enforced VM isolation.
- [nono](https://github.com/nolabs-ai/nono) — agent runtime security - zero trust, zero setup, zero latency agent sandboxing

## Cloud-Native, Kubernetes & DevSecOps Gates

- [Checkov](https://github.com/bridgecrewio/checkov) — Static code analysis tool for Terraform, Kubernetes, Dockerfile, and CloudFormation misconfigurations.
- [codex-security](https://github.com/openai/codex-security) — OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/pack
- [destructive_command_guard](https://github.com/Dicklesworthstone/destructive_command_guard) — A fast Rust safety hook that blocks destructive shell, git, and filesystem commands before AI coding agents run them. 50+ security packs (da
- [Falco](https://github.com/falcosecurity/falco) — Cloud-native runtime security engine detecting anomalous syscalls, container escapes, and unexpected network egress.
- [keypaste](https://github.com/notinferred/keypaste) — Open-source local secrets manager on a KeePass (KDBX) file: run apps without .env files, and AI agents get a secret only when you approve it
- [Kyverno](https://github.com/kyverno/kyverno) — Kubernetes-native policy engine for validating, mutating, and verifying container image signatures and Pod security.
- [ship-safe](https://github.com/asamassekou10/ship-safe) — The independent security agent for AI-written software. Finds issues, investigates whether they are real, and shows you the evidence. Determ
- [Tetragon](https://github.com/cilium/tetragon) — eBPF-based security observability and runtime enforcement for Kubernetes pods and agent sidecars.
- [toolhive](https://github.com/stacklok/toolhive) — ToolHive is an enterprise-grade platform for running and managing Model Context Protocol (MCP) servers.
- [Trivy](https://github.com/aquasecurity/trivy) — Comprehensive vulnerability, SBOM, secret, and IaC misconfiguration scanner for containers, code repos, and clusters.
- [TruffleHog](https://github.com/trufflesecurity/trufflehog) — High-signal secret scanner for discovering and verifying leaked API keys and credentials in Git history and CI/CD.

## Identity, Secrets & Zero-Trust Access

- [External Secrets Operator](https://github.com/external-secrets/external-secrets) — Kubernetes operator synchronizing secrets securely from GCP Secret Manager, AWS Secrets Manager, and Vault.
- [HashiCorp Vault](https://github.com/hashicorp/vault) — Identity-based secrets management, dynamic credentials, and encryption-as-a-service for agents and workloads.
- [Keycloak](https://github.com/keycloak/keycloak) — Open-source Identity and Access Management (OIDC/OAuth2/RFC 8693 token exchange) for human and non-human principals.
- [SPIFFE / SPIRE](https://github.com/spiffe/spire) — Cryptographic workload identity attestation for zero-trust agent-to-agent and agent-to-MCP communication.

---

## Contributing

Found an open-source AI security scanner, sandbox, red-teaming framework, or zero-trust tool missing from this list?

1. Fork this repository.
2. Add your entry in alphabetical order under the relevant section (concise, neutral 1-line description).
3. Open a Pull Request — automated CI checks will verify link validity and formatting!

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.
