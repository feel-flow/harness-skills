# Claude Code Adapter

Use the skill pack by syncing each skill directory directly under
`.claude/skills/`.

```bash
git submodule add https://github.com/feel-flow/harness-skills.git .claude/harness-skills
node .claude/harness-skills/scripts/sync.mjs --target .claude/skills
```

Expected layout:

```text
.claude/skills/type-first-entity/SKILL.md
.claude/skills/forward-only-layers/SKILL.md
```

Do not put an extra `harness-skills/skills/` nesting layer under
`.claude/skills`; most skill loaders expect each skill directory directly below
the skills root.

