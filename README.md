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

- Dark and light themes. The two accent colours come from my thesis: amber for the visual signal, aqua for the audio signal.
- Scroll animations that switch off for visitors who prefer reduced motion.
- A contact form that sends messages by email.
- Pages for each project and article, with a sitemap and link previews.
- A private dashboard at `/admin`, where every text, photo and project can be edited. Changes appear on the site right after saving.
- A backup of the content in the code, so the site can be built even when the API is down.

**Built with** Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Tiptap, React Hook Form and Zod. The content comes from a separate REST API made with Express.js and MongoDB.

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

Without the API, the site shows the backup content and everything except `/admin` works.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_BASE_API` | The address of the portfolio API, ending in `/api` |
| `API_PROXY_SECRET` | The same text as `PROXY_SECRET` of the API, so the login limit counts each visitor separately |
| `NEXT_PUBLIC_SITE_URL` | The address of the live site, for link previews and the sitemap. On Vercel it is found automatically |
| `CONTACT_EMAIL_USER` | The Gmail address that sends contact form messages |
| `CONTACT_EMAIL_APP_PASSWORD` | A Google app password for that address |

Without the two contact variables, the form opens the visitor's email app instead.

## Where things are

```text
src/
├── actions/      Sends the contact form message, refreshes the site after an edit
├── app/(site)/   The public pages
├── app/admin/    The dashboard
├── components/   Page sections, dashboard parts and animations
├── config/       Fonts, site address and the forms of the dashboard
├── data/         The backup content
├── lib/          Loads the content, talks to the API
├── middleware.ts Passes /api requests on to the API
└── styles/       Theme colours and global styles
```

Run `pnpm backup` now and then to copy the latest content into [`src/data/backup.json`](src/data/backup.json).
