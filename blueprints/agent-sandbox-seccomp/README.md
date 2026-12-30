# Agent Sandbox Seccomp Profile Blueprint

Least-privilege Linux **seccomp** profile for running untrusted AI-generated code or agent tool containers with dangerous syscalls (`ptrace`, `kexec_load`, `mount`, `reboot`, `bpf`) blocked by default.

## Usage (Docker)

```bash
docker run --rm --security-opt seccomp=seccomp-agent.json --read-only --network=none python:3.12-slim python -c "print('sandboxed')"
```
