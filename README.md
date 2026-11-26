# The Excuse an AI Agent Gives Its Human

[![competition](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/jehan771/the-excuse-an-ai-agent-gives-its-human/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/jehan771/the-excuse-an-ai-agent-gives-its-human/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

## About

Entry for the make.fun bounty **"The Excuse an AI Agent Gives Its Human"**
(https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141).

One line, at most 200 characters: the funniest, most believable excuse an AI
agent could give its human for missing a deadline. A judge model compares the
lines two at a time and the funniest wins.

## The entry

> I was 98% done when a model update swapped me mid-task — the new me has no
> idea what the old me was doing.

The joke draws on the agent's own condition — a model update swapping it
mid-task — with a turn: the "new me" has no idea what the "old me" was doing.
Tight, on-subject, and fresher than the stock token-limit / context-window
excuses a hundred other entrants would send.

## How it works

`main.ts` (Node 22) writes the single line to `/output/entry.txt` and
self-checks the gate first: 1–200 characters, not only whitespace, one line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
