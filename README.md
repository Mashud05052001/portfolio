# Mashudur Rahman Mahi

**Full Stack Developer & AI Researcher**, Sylhet, Bangladesh

I design and build complete web applications with React, Next.js and Node.js, and research multimodal deep learning for detecting audio-visual deepfakes. This repository holds the code of my portfolio website.

[LinkedIn](https://www.linkedin.com/in/mrmahi/) · [Email](mailto:masudmahi0505@gmail.com) · [Resume](public/resume.pdf)

![Home page of the portfolio](docs/preview.jpg)

## Research

**TRICON-AV: Tri-Level Consistency Modeling for Audio-Visual Deepfake Detection**
B.Sc. thesis, accepted at ICCIT 2026, to appear in IEEE Xplore.

The model checks whether the picture and the sound of a video belong together, and which of the two was altered. It adds low-rank adapters to frozen CLIP ViT-L/14 and Whisper-Small encoders.

| Accuracy | ROC-AUC | Modality attribution |
| --- | --- | --- |
| 99.62% | 99.95% | 99.50% |

Measured on 3,174 unseen FakeAVCeleb v1.2 clips.

## Selected projects

| Project | What it does | Built with | Links |
| --- | --- | --- | --- |
| TuitionBD | Tuition marketplace where guardians post tuitions and tutors bid | React, TypeScript, FastAPI, PostgreSQL | [Live](https://tuitionbd-web.vercel.app/) · [Code](https://github.com/Mashud05052001/Tution-Media-BD) |
| Plant Pals | Gardening community with posts, voting, following and paid content | Next.js, TypeScript, Express.js, MongoDB | [Live](https://plant-pals-client.vercel.app/) · [Client](https://github.com/Mashud05052001/plant-pals-client) · [Server](https://github.com/Mashud05052001/plant-pals-server) |
| QMeet | Meeting room booking | React, Redux, TypeScript, Mongoose | [Live](https://meeting-room-booking-system-frontend.vercel.app/) · [Client](https://github.com/Mashud05052001/meeting-room-booking-client) · [Server](https://github.com/Mashud05052001/Meeting-Room-Booking-System) |
| KeyMach | Online shop for mechanical keyboards | React, Redux, TypeScript, Mongoose | [Live](https://key-mach.vercel.app/) · [Client](https://github.com/Mashud05052001/keyMachClient) · [Server](https://github.com/Mashud05052001/keyMachServer) |

## About this website

- Dark and light themes that start with the setting of the visitor's device. The moving wave and the research diagram show the two signals of my thesis: amber for the picture, aqua for the sound.
- Scroll and hover animations made with CSS and a small script, without a library. They switch off for visitors who prefer reduced motion.
- A contact form that saves each message and sends it by email. One device can send two messages per hour.
- Pages for each project and article, with a sitemap and link previews.
- A private [dashboard](#dashboard-add-info) for editing all the content.
- A backup of the content in the code, so the site can be built even when the API is down.

**Built with** Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Tiptap, React Hook Form and Zod. The content comes from a separate REST API made with Express.js and MongoDB.

## Dashboard (`/add-info`)

All content of the website is edited at `/add-info`, without touching the code. The "Admin panel" link in the footer opens it, and only the admin can log in.

| Page | What can be changed |
| --- | --- |
| Profile | Name, headline, introduction, numbers, about text, contact details, photo and resume |
| Page sections | Order, titles and menu names of the homepage sections, and which ones are shown |
| Projects, Writing | Text with formatting, links and a cover image. Each item gets its own page |
| Research, Skills, Experience, Education, Awards, Leadership, Languages | The entries of each section |
| Messages | Read and delete the messages from the contact form |
| Backups | Make a backup of the content or go back to an older one. One is made automatically every day |

Entries can be added, edited, reordered and deleted. A deleted entry can be restored, or deleted forever. A saved change appears on the website right away. When Projects or Writing is hidden, its pages are hidden too.

**How the login is protected**

- A login has two steps: the email and password, then a code that is sent to the email of the admin. The code works for one minute, once, and only in the browser that asked for it.
- The API stores only a hash of the password. "Forgot password?" sends a link for a new one. The link works once, for 15 minutes.
- The API checks every request of the dashboard. If it does not belong to the email of the admin, the session ends at once.
- A login lasts one hour and can not be extended. The top bar shows the time left.
- The access token works for one minute and is kept in memory only. It is renewed with a cookie that scripts can not read.
- Closing the browser or logging out ends the session.
- After five tries, a visitor has to wait 15 minutes. There is also a limit for all visitors together.

If the hour ends while something is being edited, the text is still there after the next login.

## Run it locally

You need Node.js 20 or newer and pnpm.

```bash
git clone https://github.com/Mashud05052001/portfolio.git
cd portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Then open http://localhost:3000.

Without the API, the site shows the backup content and everything except the dashboard works.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_BASE_API` | The address of the portfolio API, ending in `/api` |
| `API_PROXY_SECRET` | The same text as `PROXY_SECRET` of the API, so the API accepts contact form messages and counts each visitor separately |
| `NEXT_PUBLIC_SITE_URL` | The address of the live site, for link previews and the sitemap. On Vercel it is found automatically |

The Gmail account that sends the contact form messages is set in the API. When it can not send, the form offers the visitor's email app instead.

## Where things are

```text
src/
├── actions/      Passes the contact form message to the API, refreshes the site after an edit
├── app/(site)/   The public pages
├── app/add-info/ The dashboard
├── components/   Page sections, dashboard parts and animations
├── config/       Fonts, site address and the forms of the dashboard
├── data/         The backup content
├── lib/          Loads the content, talks to the API
├── middleware.ts Passes /api requests on to the API
└── styles/       Theme colours and global styles
```

Run `pnpm backup` now and then to copy the latest content into [`src/data/backup.json`](src/data/backup.json).
