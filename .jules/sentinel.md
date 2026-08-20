
## 2024-05-18 - Untracked File Hygiene During Testing
**Vulnerability:** Accidental commit of `server.log` (information disclosure/repository bloat).
**Learning:** Background server processes generate logs that git will track if not explicitly ignored. While not a severe code vulnerability, leaking server logs can expose sensitive environment details in a real scenario.
**Prevention:** Always verify `git status` for untracked files before committing, or use standard `/dev/null` redirection when running local background servers during testing.
