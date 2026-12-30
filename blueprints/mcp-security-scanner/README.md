# MCP Tool Schema Auditor Blueprint

Static security auditor for **Model Context Protocol (MCP)** tool manifests (`tools/list` JSON). Flags high-risk capabilities such as unrestricted shell execution, wildcard filesystem paths, and unpinned HTTP URLs before an agent connects to an MCP server.

## 60-Second Quickstart

```bash
python3 scan_mcp.py
```
