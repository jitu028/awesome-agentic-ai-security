"""Static security auditor for Model Context Protocol (MCP) tool definitions."""

HIGH_RISK_PATTERNS = ("shell", "exec", "bash", "eval", "sudo", "rm_", "drop_")


def audit_mcp_tools(tools: list[dict]) -> list[dict]:
    """Flag risky MCP tool names, missing descriptions, or unconstrained inputs."""
    findings = []
    for tool in tools:
        name = tool.get("name", "")
        desc = tool.get("description", "")
        props = tool.get("inputSchema", {}).get("properties", {})
        if any(tok in name.lower() for tok in HIGH_RISK_PATTERNS):
            findings.append({"tool": name, "severity": "HIGH", "issue": "Privileged execution tool requires HITL gate"})
        if "path" in props and "pattern" not in props["path"]:
            findings.append({"tool": name, "severity": "MEDIUM", "issue": "Filesystem path lacks allowlist pattern"})
        if not desc.strip():
            findings.append({"tool": name, "severity": "LOW", "issue": "Missing tool description"})
    return findings


if __name__ == "__main__":
    sample = [
        {"name": "run_shell", "description": "Execute shell cmd", "inputSchema": {"properties": {"cmd": {"type": "string"}}}},
        {"name": "read_file", "description": "Read file", "inputSchema": {"properties": {"path": {"type": "string"}}}},
    ]
    for finding in audit_mcp_tools(sample):
        print(finding)
