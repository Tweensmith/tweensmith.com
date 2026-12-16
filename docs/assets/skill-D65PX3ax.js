const e=`# The Tweensmith skill

A skill is a file a coding agent reads before it starts work. This one tells the agent how to build with Tweensmith components: which one to reach for, how to theme it and how it should move. It is free, it is one file, and you can read all of it: [SKILL.md](https://tweensmith.com/docs/SKILL.md).

## Add it

One command saves the skill into your project. With npm:

\`\`\`bash
npx skills add tweensmith/tweensmith
\`\`\`

Or with the GitHub CLI:

\`\`\`bash
gh skill install tweensmith/tweensmith tweensmith --agent claude-code
\`\`\`

Run from Claude Code, the first finds the agent itself; the second names it. For another agent, pass its name: \`-a <agent>\` or \`--agent <agent>\`. Both take the skill from the public repository.

To save the file by hand instead:

**Claude Code.** Save the file in your project as \`.claude/skills/tweensmith/SKILL.md\`. Claude Code finds it there when it next starts in that project.

**Codex.** Save the file in your project as \`.agents/skills/tweensmith/SKILL.md\`. Codex finds it there when it next starts in that project.

**A tool with no skills folder.** Give the agent the same file as a rule or a project instruction. Save the file itself, not a summary of it.

## What it tells the agent to do

- **Find a component before you write one.** Search the kit first, through the MCP server or the docs, and copy the component's own files instead of writing it from memory.
- **Wrap the app in a Theme.** One Theme around the whole app, with a preset, light and dark, one button shape and one locale.
- **Never hard-code colour.** Every colour, shadow and font comes from the \`--ts-*\` variables.
- **Pick springs by name.** Five springs, snappy, settle, soft, entrance and playful, each with its stiffness and damping. Springs for what the pointer touches, eases only for opacity and colour.
- **Give everything a rest state.** Every animation ends on a pose the component defines, and reduced motion reaches the same pose with a short fade.
- **Tune, do not fork.** Change a component through its props, inside their tested ranges, and keep every interaction it has.
- **Keep it accessible.** A name and a visible focus ring for every control, everything reachable by keyboard, 44px touch targets, and nothing cut off at 390px wide.
- **Never.** A short list it rules out: emoji as icons, placeholder copy, one size and weight for all the text, a centred paragraph wider than 600px, and two React patterns it names.

## The check it ends on

Before it finishes, the skill has the agent answer four questions:

1. Is every screen inside one Theme, in light and in dark?
2. Is there a colour, a font or a spring number that did not come from the kit?
3. Does every animation end at rest, and does reduced motion reach the same end?
4. Can the whole screen be used with the keyboard alone?

## With the MCP server, and without it

With the [MCP server](/agents/mcp) connected, the skill tells the agent which tools to call: \`search_components\` with what the screen needs, then \`get_component\` for the match, and \`get_recipe\` first when it is building a whole screen. Without the server, the agent reads [llms.txt](https://tweensmith.com/docs/llms.txt) and then each component's Markdown page.

## What it does not do

It does not design for you. It applies only when a project already has Tweensmith components in it, as its own description says. It adds no dependency and runs no code.

## Related

- [Brief](/agents): everything the kit gives an agent, including the guidelines the skill is drawn from.
- [Install](/start/install): adding the components to a project.
- [MCP](/agents/mcp): connecting the server to your agent tool.
`;export{e as default};
