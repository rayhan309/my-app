<div align="center">

# Abu Rayhan — Developer Portfolio

**A full-stack, animated portfolio with meeting booking, a contact system and an admin dashboard.**

[Live site](https://rayhanwebdev.vercel.app) · [GitHub](https://github.com/rayhan309) · [Download CV](https://rayhanwebdev.vercel.app/Abu_Rayhan_CV.pdf)

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47a248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06b6d4?logo=tailwindcss&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-007fff?logo=mui&logoColor=white)

</div>

---

## Overview

This is more than a static portfolio. It's a small production app: visitors can browse projects, read case studies, book a 30-minute call and send messages, and every message lands in my inbox as a styled email. Behind it sits a private admin dashboard where I manage projects and bookings without touching code.

## Features

### Design and motion
- **Interactive 3D background:** a neural-network particle field built with Three.js / React Three Fiber that reacts to the mouse.
- **Page-load intro:** an animated entrance sequence on first visit.
- **Custom cursor:** a cursor that follows the pointer and reacts to hover.
- **Scroll-driven animations:** sections reveal with GSAP and Framer Motion as you scroll.
- **Typing headline:** the hero rotates through roles with a typewriter effect.
- **Responsive layout:** tuned for mobile, tablet and desktop, with a slide-out mobile menu.

### Pages
| Route | What it shows |
| --- | --- |
| `/` | Hero, about, skills, selected projects, services and contact |
| `/projects` | Full project gallery |
| `/projects/[name]` | Case study page: overview, features, tech stack, role, gallery and live links |
| `/services` | Services in detail |
| `/booking-meeting` | Meeting booking calendar |
| `/dashboard` | Private admin dashboard (login required) |

### Meeting booking
- 30-minute slots between 10:00 AM and 11:00 PM (Asia/Dhaka by default).
- Bookings open up to 10 days ahead; same-day bookings need at least 1 hour's notice.
- Booked slots are stored in MongoDB so the same slot can't be booked twice.
- Both sides get a confirmation email with an **`.ics` calendar invite** attached.

### Contact system
- Validated contact form (React Hook Form).
- Sends two branded HTML emails through Nodemailer: a notification to me and a confirmation to the visitor, each with a plain-text fallback.

### Admin dashboard
- Secure login with a signed token.
- **Projects:** create, edit and delete projects, with image uploads to ImageKit. Changes go live without a redeploy.
- **Bookings:** view upcoming meetings and update their status.

### Engineering
- Next.js App Router with route handlers for the API.
- TanStack Query for client-side data fetching and caching.
- Cache revalidation by tag, so content updates show up right away.
- SEO metadata, Open Graph and Twitter cards, plus a custom favicon.
- Downloadable CV served from `/public`.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Material UI, Emotion |
| Animation & 3D | Framer Motion, GSAP, Three.js, React Three Fiber, Drei, Swiper |
| Data | MongoDB, TanStack Query, React Hook Form |
| Services | Nodemailer (Gmail SMTP), ImageKit |
| Deployment | Vercel |

### What each technology does here

#### Core
| Technology | Used for |
| --- | --- |
| **Next.js 16** | App Router pages, server rendering, API route handlers, image and font optimization, cache revalidation |
| **React 19** | Component-based UI for every page and section |
| **TypeScript** | Type safety across components, API routes and data models |

#### Styling and UI
| Technology | Used for |
| --- | --- |
| **Tailwind CSS 4** | Utility-first layout, spacing and typography |
| **Material UI (MUI)** | Buttons, navbar, drawer, form fields and dashboard components, with a custom dark theme |
| **Emotion** | CSS-in-JS engine behind MUI styling |
| **Lucide React & React Icons** | Interface and social media icons |
| **next-themes** | Dark theme handling |
| **clsx & tailwind-merge** | Clean, conflict-free conditional class names |
| **next/font** | Self-hosted Outfit and Instrument Serif fonts |

#### Animation and 3D
| Technology | Used for |
| --- | --- |
| **Three.js** | 3D rendering engine for the background |
| **React Three Fiber & Drei** | The interactive neural-network particle background, written as React components |
| **GSAP** | Scroll-triggered section reveals and the scroll-aware navbar |
| **Framer Motion** | Fade-in, slide-up and hover animations in the hero, about and cards |
| **Swiper** | Touch-friendly sliders and carousels |

#### Data and forms
| Technology | Used for |
| --- | --- |
| **MongoDB** | Stores projects and meeting bookings |
| **TanStack Query** | Fetches, caches and refreshes project and booking data on the client |
| **React Hook Form** | Contact, booking and dashboard forms with validation |

#### Services and integrations
| Technology | Used for |
| --- | --- |
| **Nodemailer (Gmail SMTP)** | Sends contact and booking emails, including `.ics` calendar invites |
| **ImageKit** | Uploads, stores and optimizes project images from the dashboard |

#### Tooling and deployment
| Technology | Used for |
| --- | --- |
| **ESLint** | Code quality and Next.js best-practice checks |
| **PostCSS** | Builds the Tailwind CSS output |
| **Vercel** | Hosting, builds and deployments |
| **Git & GitHub** | Version control |

## Project structure

```
src/
├── app/                 # Pages and API route handlers
│   ├── api/             # contact, booking, projects and admin endpoints
│   ├── booking-meeting/
│   ├── dashboard/
│   ├── projects/
│   └── services/
├── components/
│   ├── home/            # Hero, About, Skills, Projects, Services, Contact
│   ├── projects/        # Project cards and case-study page
│   ├── booking/         # Booking calendar
│   ├── dashboard/       # Admin panels and forms
│   └── shared/          # Navbar, 3D background, cursor, intro, smooth scroll
├── lib/                 # DB, mail templates, booking rules, auth, data
├── providers/           # Theme, MUI and React Query providers
└── theme/               # MUI theme
```

## Getting started

**Requirements:** Node.js 20 or later, a MongoDB database, a Gmail account with an app password and an ImageKit account.

```bash
git clone https://github.com/rayhan309/my-portfolio-type.git
cd my-portfolio-type
npm install
```

Create a `.env` file in the project root:

```env
# MongoDB
MONGO_DB_URI=
MONGO_DB_NAME=
MONGO_BOOKINGS_COLLECTION=
MONGO_PROJECTS_COLLECTION=

# Admin dashboard
ADMIN_EMAIL=
ADMIN_PASSWORD=
ADMIN_SECRET=

# Email (Gmail SMTP)
MAIL_APP_NAME=          # full Gmail address that sends the mail
MAIL_APP_PASS=          # 16-character Gmail app password
CONTACT_TO_EMAIL=       # where new messages are delivered
MY_EMAIL=
MAIL_FROM_NAME=

# ImageKit
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=
IMAGEKIT_PRIVATE_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
BOOKING_TIMEZONE=Asia/Dhaka
NEXT_PUBLIC_BOOKING_TZ=Asia/Dhaka
```

> Gmail app passwords are created at <https://myaccount.google.com/apppasswords> (2-Step Verification must be on).

Then run:

```bash
npm run dev      # start the dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # lint the code
```

## Deployment

The site is deployed on **Vercel**. Import the repository, add the same environment variables in the project settings and deploy.

## Contact

**Abu Rayhan:** Full Stack Software Engineer, Dhaka, Bangladesh

- Portfolio: [rayhanwebdev.vercel.app](https://rayhanwebdev.vercel.app)
- GitHub: [@rayhan309](https://github.com/rayhan309)
- LinkedIn: [abu-rayhan-dev](https://www.linkedin.com/in/abu-rayhan-dev-2514b5390/)
- X: [@AbuRayhan1818](https://x.com/AbuRayhan1818)

---

<div align="center">Built with care by Abu Rayhan.</div>
