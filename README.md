# Zeyu Chen — Personal Site

Source of <https://zeyuuuchen.github.io> (mirrored on <https://zeyuuuchen-github-io.vercel.app>): a bilingual (EN/中文) personal archive built with React, Vite, Tailwind and Motion.

| Page | Content |
|---|---|
| Home | Intro: AI researcher, hackathon builder & photographer |
| Education | TUM (PhD), Tsinghua University, TUM exchange, Zhejiang University |
| Research | UW-SDF, ROV6D, MonoGSDF, AquaSim and other papers |
| Portfolio | Photography and video |
| **Hackathons** | Public hackathon projects with event, result, demo and source links |
| Games | HalloWelt, playable in a retro TV (also winner of the Claude Builders Club Hackathon @ TUM) |

## Run locally

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run build    # static build in dist/
```

Hackathon entries live in `src/pages/Hackathons.tsx`; add a project by appending to the `projects` array.
