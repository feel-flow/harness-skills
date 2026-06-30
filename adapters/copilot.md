# GitHub Copilot Adapter

GitHub Copilot environments vary. Use one of these patterns:

1. Put a short harness summary in repository custom instructions.
2. Add selected skill text to Copilot Spaces or team knowledge.
3. Mirror the relevant `skills/<name>/SKILL.md` files into your repository
   documentation.

Recommended custom-instruction excerpt:

```markdown
This project uses a six-layer harness:
types -> config -> repositories -> services -> runtime -> ui.

Keep dependencies forward-only. Do not import UI/runtime from services or
repositories. Do not read `process.env` outside config. Do not use ORM clients
outside repositories. Cross-cutting concerns go through providers.
```

