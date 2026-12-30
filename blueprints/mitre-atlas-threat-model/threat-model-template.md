# Agentic AI Threat Model (MITRE ATLAS + OWASP LLM/Agentic Top 10)

| Threat Category | Attack Vector | Impact | Mitigation / Control |
| :--- | :--- | :--- | :--- |
| **LLM01 / AML.T0051** | Indirect prompt injection via RAG docs or web pages | Unauthorized tool execution, data exfiltration | Input sanitization (`LLM Guard`), untrusted context tagging, HITL gates |
| **LLM06: Excessive Agency** | Over-privileged MCP tools or wildcard DB/FS access | Destructive writes, lateral movement | Least-privilege tool allowlists, Cedar/OPA policy-as-code |
| **MCP Tool Poisoning** | Malicious tool descriptions or rug-pull schema updates | Hidden instruction execution | Pin MCP server versions, static schema audit (`agent-scan`) |
| **Credential Exfiltration** | Agent leaks `.env` / API keys in outbound HTTP or logs | Account takeover, cloud spend abuse | Egress firewall (`Pipelock`), short-lived SPIFFE/Vault tokens |
| **Unsafe Code Execution** | Agent executes arbitrary generated Python/shell code | Container escape, host compromise | MicroVM / kernel isolation (`Firecracker`, `gVisor`, `E2B`) + seccomp |
