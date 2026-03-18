<p align="center">
  <img src="public/og-image.png" alt="testyoagent" width="600" />
</p>

<h1 align="center">testyoagent</h1>

<p align="center">
  <strong>how well does your AI really know you?</strong>
</p>

<p align="center">
  Copy a prompt. Paste it into your AI. See if it actually knows you.
</p>

<p align="center">
  <a href="https://testyoagent.com">testyoagent.com</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-live-brightgreen?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/signup-none-black?style=flat-square" alt="No Signup" />
  <img src="https://img.shields.io/badge/data_collected-zero-black?style=flat-square" alt="No Data" />
  <img src="https://img.shields.io/badge/vibes-immaculate-blueviolet?style=flat-square" alt="Vibes" />
</p>

---

## the idea

You talk to your AI every day. You tell it your problems, your plans, your hot takes. But does it actually *know* you?

**testyoagent** is a collection of prompts designed to find out. Pick a prompt (or a whole pack), paste it into ChatGPT, Claude, Gemini, Grok, or whatever you use, and see what comes back.

Some answers will be scary accurate. Some will be hilariously wrong. Either way, you're sharing it in the group chat.

## how it works

```
1. Pick a prompt pack (or just one prompt)
2. Hit copy
3. Paste it into your AI
4. Laugh, cry, or screenshot it
5. Send it to your friends
```

No accounts. No API keys. No data collected. Just prompts and copy buttons.

## prompt packs

| Pack | What it tests |
|------|--------------|
| **The Basics** | Name, age, job, city. The stuff your AI should definitely know. |
| **The Vibes Check** | Personality, habits, what you care about. Gets personal real quick. |
| **The Roast** | Your AI talks shit about you. Based on evidence. |
| **The Deep Cut** | Theme songs, restaurant orders, career 180s. The weird stuff. |

## try it with

<table>
  <tr>
    <td align="center"><strong>ChatGPT</strong><br/>Open AI's classic</td>
    <td align="center"><strong>Claude</strong><br/>Anthropic's thinker</td>
    <td align="center"><strong>Gemini</strong><br/>Google's brain</td>
    <td align="center"><strong>Grok</strong><br/>X's wildcard</td>
  </tr>
</table>

Each agent has a quick-launch button on the site that drops you right into a new chat with a starter prompt ready to go.

## tech

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- Deployed on **Vercel**
- Fully static. No backend. No database. No auth. Nothing to hack.

## run it locally

```bash
git clone https://github.com/whassan99/TestYoAgent.git
cd TestYoAgent
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) and you're in.

## contribute

Got a prompt that would be funny? A whole new pack idea? Open a PR.

The prompt data lives in `lib/prompts.ts`. Add your prompts there and they show up on the site. That's it.

**Some rules:**
- Keep it fun, not mean
- No corporate speak
- If it wouldn't make someone screenshot it and send it to a friend, it's probably not the right prompt

## faq

**Do you collect any data?**
No. Zero. Nothing. The site is fully static. There's no backend to collect anything even if we wanted to.

**Does this work with [insert AI]?**
If your AI has a chat interface and remembers your conversations, yes. The prompts are just text. Copy and paste works everywhere.

**Can I add my own prompts?**
Fork it, edit `lib/prompts.ts`, open a PR. Or just open an issue with your idea.

**Why did you make this?**
Because it's funny and because we were curious. That's the whole reason.

---

<p align="center">
  no data collected. no signup. just vibes.
</p>

<p align="center">
  built by <a href="https://github.com/whassan99">@whassan99</a>
</p>
