export type Kind =
  | "market"
  | "school"
  | "hospital"
  | "office"
  | "police"
  | "tower"
  | "datacenter"
  | "lab";

export interface Place {
  id: string;
  kind: Kind;
  label: string;
  name: string;
  period: string;
  teaser: string;
  story: string[];
  stack: string[];
  network: string[];
  delivery?: string[];
  decisions: string[];
  links?: { href: string; label: string }[];
  x: number;
  w: number;
  h: number;
}

export const GROUND = 760;
export const HUB_X = 1280;

export const places: Place[] = [
  {
    id: "americatobd",
    kind: "market",
    label: "The market",
    name: "AmericaToBD",
    period: "FAARNS · Dec 2024 – Jun 2025",
    teaser: "A cross-border shop that pulls products from Amazon, eBay, Walmart and Nike.",
    story: [
      "I built the whole backend for a live e-commerce site that handles real payments.",
      "Products are scraped automatically. When scraping fails, the buyer gets a manual request form instead of an error.",
      "There's an admin dashboard for orders, customers and sales.",
    ],
    stack: ["Django", "PostgreSQL", "Playwright", "BeautifulSoup", "bKash", "JWT"],
    network: ["Shopper", "Django API", "Scraper workers", "PostgreSQL"],
    decisions: [
      "Headless browser scraping, because the big stores render prices with JavaScript.",
      "A graceful fallback to a manual form, so a broken scraper never loses a sale.",
    ],
    links: [
      { href: "https://americatobd.com", label: "americatobd.com" },
      { href: "https://americatobd.us", label: "americatobd.us" },
      { href: "https://github.com/mohammadSelimReza/Global-shopping-automation-and-forwarding-platform-server", label: "Backend code on GitHub" },
    ],
    x: 70,
    w: 150,
    h: 112,
  },
  {
    id: "eduflow",
    kind: "school",
    label: "The school",
    name: "EduFlow",
    period: "Nov 2026",
    teaser: "One platform for many schools, each with features switched on to suit it.",
    story: [
      "A school and college platform for Bangladesh. Each institute is a separate tenant.",
      "A developer portal sets up institutes and turns each feature (community, quizzes, courses, attendance) on or off.",
      "A Flutter community app keeps key actions one tap away and puts settings deeper.",
    ],
    stack: ["TypeScript", "Prisma", "PostgreSQL", "Docker", "Nginx", "Flutter"],
    network: ["App / browser", "Nginx (TLS)", "API on 127.0.0.1", "PostgreSQL"],
    delivery: ["Build", "Sync to VPS over SSH", "docker compose up", "nginx -t, reload"],
    decisions: [
      "PostgreSQL + Prisma instead of MongoDB, because school data is relational.",
      "Services listen on localhost only, so a shared VPS can't expose them by accident.",
    ],
    x: 250,
    w: 190,
    h: 160,
  },
  {
    id: "healthstar",
    kind: "hospital",
    label: "The hospital",
    name: "Health Star",
    period: "Nov 2026 · ~30 real users",
    teaser: "When someone needs blood, matching donors nearby get a push notification.",
    story: [
      "A blood request reaches donors with the same blood group within 30 km.",
      "No donor gets more than 3 requests a day, and anyone who gave blood in the last 90 days is skipped.",
      "The patient's phone number is shown only to the requester and to donors who accept.",
    ],
    stack: ["FastAPI", "async SQLAlchemy", "PostGIS", "Celery", "Redis", "FCM"],
    network: ["Flutter app", "Traefik", "FastAPI", "PostGIS radius query", "Celery → FCM push"],
    delivery: ["git push", "Dokploy builds", "alembic upgrade", "gunicorn starts"],
    decisions: [
      "PostGIS does the distance search in the database instead of in Python.",
      "Migrations run at startup, so production gets fixed forward, never rolled back.",
    ],
    x: 480,
    w: 170,
    h: 250,
  },
  {
    id: "startrack",
    kind: "office",
    label: "The office tower",
    name: "StarTrack attendance",
    period: "Star Innovative · Nov 2026",
    teaser: "Face-verified attendance: backend, admin portal and app wiring, live in one day.",
    story: [
      "Staff check in from a Flutter app, and their face is verified against their profile.",
      "I built the NestJS backend and the super-admin portal, connected the app and deployed it all on 18 Nov 2026.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Flutter", "AWS Rekognition"],
    network: ["Flutter app", "Nginx + Let's Encrypt", "NestJS API", "Face matcher", "PostgreSQL"],
    delivery: ["Build images", "Docker Compose", "Only the reverse proxy is public", "certbot TLS"],
    decisions: [
      "Face matching sits behind a FaceMatcher interface, so the cloud provider can be swapped for a local one.",
      "One error format ({ error: { code, message } }) shared by the API and the app, checked by a contract test.",
    ],
    x: 690,
    w: 120,
    h: 380,
  },
  {
    id: "geniea",
    kind: "police",
    label: "The station",
    name: "GenieA",
    period: "Star Innovative · 2026 · 10k+ downloads",
    teaser: "A public-safety app used by a metropolitan police force: one-tap SOS, incident reports and live officer tracking.",
    story: [
      "Developed by Star Innovative Technologies for a metropolitan police force. I'm the main contributor to its backend.",
      "Police station areas are geofenced, and staff see only the areas they're assigned to.",
      "I added an admin console, an activity log and authenticator-app 2FA, without breaking the live apps.",
      "I cut a slow admin dashboard from 19 seconds to 0.65 seconds of server time.",
    ],
    stack: ["NestJS", "Microservices", "PostgreSQL / PostGIS", "Redis", "RabbitMQ", "Docker"],
    network: ["Citizen & police apps", "Gateway", "Auth service", "Domain services", "PostGIS"],
    delivery: ["Pull request + review", "staging branch", "Staging server", "main → production"],
    decisions: [
      "No change may break the APIs that the live apps call. Every read path is checked before a change ships.",
      "Bulk production changes go one record first, get tested, then run for the rest.",
    ],
    links: [
      { href: "https://www.geniea.app", label: "geniea.app" },
      { href: "https://apps.apple.com/us/app/geniea/id6752412898", label: "App Store" },
      { href: "https://play.google.com/store/apps/details?id=com.startechnologies.genie_a", label: "Google Play" },
    ],
    x: 850,
    w: 180,
    h: 190,
  },
  {
    id: "jobpulse",
    kind: "tower",
    label: "The cell tower",
    name: "JobPulse",
    period: "Freelance · 2026",
    teaser: "Job alerts by SMS, paid for through the subscriber's mobile carrier.",
    story: [
      "Subscribers get job offers by SMS and pay through their mobile carrier's billing.",
      "I hardened the money path: an allowlist of carrier events, 24-hour de-duplication of retried callbacks, and a cap on daily charge attempts.",
      "I rebuilt production on a clean VPS that redeploys on every push to main.",
    ],
    stack: ["Django", "DRF", "Celery Beat", "PostgreSQL", "Redis", "Caddy"],
    network: ["Phone (SMS / USSD)", "Carrier API", "Caddy", "Django API", "Celery broadcasts"],
    delivery: ["Push to main", "GitHub Actions", "SSH forced-command key", "deploy.sh (+ rollback)"],
    decisions: [
      "The deploy key can only run one script, so a leaked CI key can't open a shell.",
      "Carrier callbacks are idempotent: a retried callback never charges twice.",
    ],
    links: [{ href: "https://github.com/mohammadSelimReza/JobPulse-Web-App", label: "Code on GitHub" }],
    x: 1065,
    w: 70,
    h: 430,
  },
  {
    id: "infra",
    kind: "datacenter",
    label: "The data center",
    name: "Our own servers",
    period: "Star Innovative · Nov – Dec 2026",
    teaser: "Every cable in this city ends here. I set up and run the servers our apps live on.",
    story: [
      "I set up and run the servers for my team's apps: isolated virtual machines, reverse proxies, TLS and DNS.",
      "Everything is monitored with Prometheus, Grafana and Loki, and alerts reach the team when something breaks.",
      "We replaced a paid VPS with our own hardware, using free tools only.",
    ],
    stack: ["Debian", "Proxmox VE", "Docker", "Traefik / Nginx / Caddy", "Cloudflare", "Syncthing"],
    network: ["Internet", "Cloudflare", "Reverse proxy", "Isolated app VMs", "Monitoring"],
    delivery: ["Images in a registry", "Pinned by digest", "Server pulls them"],
    decisions: [
      "Each service gets its own VM and private network, so one broken app can't take the others down.",
      "Learned the hard way: backups come before any destructive step, and forced commands are never chained after graceful ones.",
    ],
    links: [{ href: "https://status.selimreza.cloud", label: "Live status of my servers" }],
    x: 1175,
    w: 210,
    h: 140,
  },
  {
    id: "lab",
    kind: "lab",
    label: "The lab",
    name: "Live lab",
    period: "Dec 2026 · running now",
    teaser: "Small, real systems you can try right now, running on my own server.",
    story: [
      "Face search: watch a photo become a match, every step timed. Only synthetic faces, and nothing you upload is stored.",
      "Chaos lab: break a live queue-and-worker system and watch retries, a dead-letter queue and a circuit breaker keep it up.",
      "Query lab, request journey and a canary deploy that catches a buggy release, all with real numbers.",
    ],
    stack: ["FastAPI", "OpenCV", "PostgreSQL", "Redis", "RabbitMQ", "Prometheus", "Docker Compose", "nginx"],
    network: ["Your browser", "nginx (TLS)", "127.0.0.1:71xx", "one container per demo", "private databases"],
    delivery: ["git push", "tests run in the Docker build", "docker compose on my server", "status page"],
    decisions: [
      "Every number on every demo is measured, never typed. Where a demo has a weakness, the page says so.",
      "Databases and queues have no public ports, and each demo's login can only open its own database.",
    ],
    links: [
      { href: "https://lab.selimreza.cloud", label: "All demos" },
      { href: "https://face.selimreza.cloud", label: "Face search" },
      { href: "https://chaos.selimreza.cloud", label: "Chaos lab" },
      { href: "https://query.selimreza.cloud", label: "Query lab" },
      { href: "https://journey.selimreza.cloud", label: "Request journey" },
      { href: "https://ship.selimreza.cloud", label: "Ship it" },
    ],
    x: 1420,
    w: 140,
    h: 170,
  },
];

export const incident = {
  title: "Every login returned 500 right after a deploy",
  where: "Health Star · Nov 2026",
  steps: [
    { tag: "What broke", text: "Logins failed with an async database error. Tests passed because they used mocks." },
    {
      tag: "Why not roll back",
      text: "The API runs migrations at startup, so the old build couldn't find the new schema version. A rollback would have taken the whole API down.",
    },
    { tag: "What I did", text: "Shipped a small hotfix forward, separate from feature work, and confirmed logins worked." },
    {
      tag: "What changed",
      text: "Anything that touches database sessions is now also tested against a real PostgreSQL, not mocks.",
    },
  ],
};

export const LAB_URL = "https://lab.selimreza.cloud";

export const contact = {
  email: "mail@selimreza.cloud",
  github: "https://github.com/mohammadSelimReza",
  linkedin: "https://www.linkedin.com/in/selim-reza-dev/",
};

export const HIRE_MAILTO = `mailto:${contact.email}?subject=${encodeURIComponent("Project enquiry")}`;

export const offers = [
  {
    name: "AI feature pilot",
    price: "$45–60/h, or a fixed-price 2-week pilot",
    what: "Add search, summaries, classification or alerts to data you already have, with patient and personal data kept out of prompts where it doesn't belong.",
    deliverable: "A working feature behind a flag, plus notes on how it was tested.",
  },
  {
    name: "Backend and cloud audit",
    price: "$400–700 fixed",
    what: "A read-only review of your AWS or VPS, Docker, database and CI/CD for security gaps and wasted spend.",
    deliverable: "Prioritised findings with estimated monthly savings, and fixes on request.",
  },
  {
    name: "Django / PostgreSQL performance rescue",
    price: "$500–900 fixed",
    what: "Profile the slowest endpoints, fix N+1 queries, indexes and caching.",
    deliverable: "Before-and-after timings for every endpoint touched.",
  },
  {
    name: "Maintenance retainer",
    price: "$400–800/month",
    what: "Upgrades, monitoring, bug fixes and a monthly health report for a live app.",
    deliverable: "A fixed number of hours each month and an agreed response time.",
  },
];
