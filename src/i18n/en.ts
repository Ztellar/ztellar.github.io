import type { Dict } from './types';

export const en: Dict = {
  lang: 'en',
  meta: {
    title: 'Benjamín Salamanca — Full-Stack Developer',
    description:
      'Benjamín Salamanca, full-stack developer from Temuco, Chile. Founder of Spot Ticket, tickets that can’t be counterfeited, and author of an age proof that reveals none of your data.',
  },
  nav: { story: 'Story', work: 'Work', offline: 'Off the clock', contact: 'Contact', cv: 'CV' },
  langSwitch: { otherPath: '/', otherLabel: 'ES', ariaLabel: 'Cambiar a español' },
  skymap: {
    ariaLabel: 'Constellation map: each one leads to a section',
    hint: 'Each constellation around the black hole opens a section.',
  },
  hero: {
    kicker: 'Temuco · Chile',
    name: 'Benjamín Salamanca',
    role: 'Full-stack developer · Founder of Spot Ticket',
    ctaStory: 'Read the story',
    ctaWork: 'See my work',
  },
  story: {
    heading: 'Transfer orbit',
    paragraphs: [
      'I have always liked astronomy. I wanted to study it, but that meant leaving Temuco and it wasn’t possible, so I enrolled in Computer Science Engineering at Universidad de La Frontera.',
      'It wasn’t the original plan, but there I found something I like just as much: building complete systems, from the data all the way to the screen someone uses every day.',
      'What drives me most is building things that fix problems I’ve seen up close. As a musician and as part of the audience I saw ticket scams, and that’s where Spot Ticket came from. When thousands of ID card photos used for age checks on Discord were leaked, I wanted to show it can be done without handing over your data, and that’s where my zero-knowledge age proof came from.',
      'Along the way I taught robotics to school students, worked on an app in production in the Dominican Republic and did my internship at ESO’s Paranal Observatory, on the infrastructure that records what happens in its telescopes. That’s where my two interests met. It was a milestone, not the destination: what comes next is building more.',
    ],
    orbit: {
      ariaLabel: 'Diagram of a transfer orbit from Temuco to today, with the milestones along the way.',
      inner: 'Temuco',
      outer: 'Today',
      waypoints: [
        { year: '2021', label: 'Computer Science Engineering, UFRO' },
        { year: '2022', label: 'Mentor at Fundación Mustakis' },
        { year: '2025', label: 'Internships and first full-stack job' },
        { year: '2025', label: 'Founded Spot Ticket' },
        { year: '2026', label: 'Internship at ESO · Paranal Observatory' },
        { year: '2026', label: 'Zero-knowledge age proof' },
      ],
      caption:
        'A Hohmann transfer orbit takes a spacecraft from one orbit to another by going halfway around. It isn’t the most direct path; it’s the one that works with what you have.',
    },
  },
  work: {
    heading: 'Work',
    intro: 'What I’ve built on my own, told properly. The full list of roles and dates is in the CV.',
    projects: [
      {
        name: 'Spot Ticket',
        tagline: 'Tickets that can’t be counterfeited, with fair resale.',
        context: 'Founder · Spot Ticket SpA · Live, ahead of launch · TICSUR 2026, Temuco',
        originHeading: 'Why it exists',
        origin: [
          'Spot Ticket comes from three sides of the same experience. As part of the audience, I kept seeing ticket scams in Facebook groups. As a musician, I organized shows with my former bands and saw from the inside how hard it is to sell tickets in an orderly way. And as a fan, I’ve gone to see several of my favorite bands live.',
          'The goal is for buying a ticket to be safe for whoever attends and fairer for whoever plays.',
        ],
        whatHeading: 'What it does',
        what: [
          'Every ticket is a Solana cNFT: it can’t be duplicated or forged.',
          'Regulated resale, with rules set by the organizer.',
          'NFC entry with offline validation at the door.',
          'Fan clubs and higher revenue for artists.',
        ],
        stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Solana cNFTs', 'Expo / React Native', 'NFC'],
        url: 'https://spoticket.cl',
        visit: 'spoticket.cl ↗',
      },
      {
        name: 'Age proof without data',
        tagline: 'Prove you’re an adult without showing your ID card.',
        context: 'Personal project · Open source · Android · 2026',
        originHeading: 'Why it exists',
        origin: [
          'Today, to prove you are 18, you hand over your ID card, and whoever looks at it sees your name, your national ID number, your date of birth and your photo. In 2025, thousands of ID card photos that a vendor kept to verify the age of Discord users were leaked.',
          'I wanted to show that age verification can exist without the data ever leaving each person’s phone.',
        ],
        whatHeading: 'What it does',
        what: [
          'Reads the NFC chip of the Chilean ID card and matches your face against the chip’s photo, with a liveness check.',
          'The phone generates a zero-knowledge proof (RISC Zero): whoever receives it only learns you are over 18.',
          'Nothing from the ID card leaves the phone: not the data, not the photo, not the camera images.',
          'Post-quantum signature (ML-DSA-65); tested end to end with a real ID card.',
        ],
        stack: ['Kotlin', 'Rust', 'RISC Zero', 'NFC · ICAO 9303', 'ML-DSA', 'Android'],
        url: 'https://github.com/Ztellar/zero-knowledge-age-proof',
        visit: 'See on GitHub ↗',
      },
    ],
    othersHeading: 'Other work',
    others: [
      {
        name: 'Telescope logs to Kafka',
        org: 'ESO · Paranal Observatory',
        period: '2026',
        text: 'Internship: migrated log collection from telescopes and instruments to Kafka and upgraded legacy Grafana dashboards.',
      },
      {
        name: '3tiz',
        org: 'SM Factory',
        period: '2025 — 2026',
        text: 'Feature development and bug fixing for a Flask + Angular/Ionic app in production in the Dominican Republic, nearing a US launch.',
      },
      {
        name: 'Internal metrics platform',
        org: 'CTR',
        period: '2025',
        text: 'Metrics, overtime and receipts tracking for two business processes. Angular, Spring Boot, CI/CD and a VPS.',
      },
      {
        name: 'Fleet data pipeline',
        org: 'Transportes Llico',
        period: '2025',
        text: 'Data Warehouse and ETL with AWS and Spark for a unified alert system, plus a platform to visualize it.',
      },
    ],
    stackHeading: 'What I work with',
    stack: ['TypeScript', 'Node.js / NestJS', 'React / Next.js', 'React Native', 'Angular', 'Python', 'Rust', 'Kotlin', 'PostgreSQL', 'Redis', 'Kafka', 'Google Cloud', 'AWS', 'Solana'],
    cvNote: 'See full CV',
  },
  offline: {
    heading: 'Off the clock',
    intro: 'What I do when I’m not coding.',
    music: {
      heading: 'Music',
      text: 'I listen to a lot of music, almost always rock, metal or jazz fusion.',
      favoriteLabel: 'Favorite band',
      favorite: 'Avenged Sevenfold',
      groups: [
        { label: 'Metal', items: ['Mastodon', 'Gojira', 'Megadeth', 'Ghost', 'Symphony X', 'Nightwish'] },
        { label: 'Japanese fusion & city pop', items: ['Casiopea', 'Masayoshi Takanaka', 'ryusenkei'] },
      ],
    },
    bass: {
      heading: 'Bass',
      text: 'I play bass. With my former bands we also organized our own shows, and that’s part of where the idea for Spot Ticket came from.',
    },
    ygo: {
      heading: 'Yu-Gi-Oh!',
      deck: 'Kozmo',
      text: 'My favorite deck. I like it because it combines Star Wars with The Wizard of Oz.',
    },
    travel: {
      heading: 'Travel',
      text: 'I like traveling and getting to know new places.',
    },
  },
  contact: {
    heading: 'Contact',
    blurb: 'A project, an opportunity, or a chat about software, astronomy or music? Reach out.',
    email: 'b.salamanca01@ufromail.cl',
    github: 'https://github.com/Ztellar',
    linkedin: 'https://www.linkedin.com/in/benjaminsalamanca/',
    cv: 'Download CV',
    builtWith: 'Built with Astro · stars from the Yale Bright Star Catalog',
  },
  cv: {
    title: 'Full Stack Software Engineer · Founder of Spot Ticket · Computer Science Engineering',
    summary:
      'Full stack software engineer focused on backend (TypeScript, Node.js, NestJS). I founded Spot Ticket, a ticketing platform in production with microservices on Google Cloud Run, and built a zero-knowledge age proof in Rust. Experience with Apache Kafka at ESO’s Paranal Observatory and data pipelines with AWS and Spark.',
    location: 'Temuco, Chile',
    experienceHeading: 'Experience',
    experience: [
      {
        role: 'Founder and Developer',
        company: 'Spot Ticket SpA',
        period: 'Dec 2025 — Present',
        bullets: [
          'Ticketing platform in production (spoticket.cl): 5 NestJS microservices on Google Cloud Run, a Next.js web app, and Expo apps for fans and for door validation.',
          'MercadoPago payments, resale with a price cap and royalties, Fan Clubs, and tickets minted as Solana cNFTs, validated by rotating QR code or NFC, including offline.',
          'Incorporated the company in October 2026; compliance with Chile’s data protection law (Ley 21.719) and over 1,900 automated tests on every deploy.',
        ],
      },
      {
        role: 'Software Engineering Intern',
        company: 'ESO · Paranal Observatory',
        period: 'Jul 2026 — Nov 2026',
        bullets: [
          'Migrated log collection from the telescopes and instruments to Apache Kafka, a critical part of the monitoring infrastructure.',
          'Upgraded dashboards built on legacy Grafana versions.',
        ],
      },
      {
        role: 'Full-Stack Developer',
        company: 'SM Factory',
        period: 'Sept 2025 — Oct 2026',
        bullets: [
          'Feature development and bug fixing for "3tiz", in production in the Dominican Republic and nearing a US launch.',
          'Corrective and evolutionary maintenance of a production Flask + Angular/Ionic/Capacitor app.',
        ],
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'CTR',
        period: 'May 2025 — Jun 2025',
        bullets: [
          'Internal web platform for metrics tracking, overtime accounting and receipts across two business processes.',
          'Angular frontend, Spring Boot backend, CI/CD on Bitbucket, deployed to a VPS.',
        ],
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'Transportes Llico',
        period: 'Jan 2025 — Feb 2025',
        bullets: [
          'Scripts for automated real-time data ingestion.',
          'Data Warehouse and ETL processes with AWS and Spark for a unified fleet alert system.',
          'Full-stack web platform with GitLab CI/CD for high-granularity data visualization.',
        ],
      },
      {
        role: 'Mentor',
        company: 'Fundación Mustakis',
        period: '2022 — 2026',
        bullets: [
          'Taught educational robotics and game development workshops (Scratch and Roblox Studio) to students from 7th grade to high school.',
        ],
      },
    ],
    skillsHeading: 'Technologies',
    skills: [
      { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Rust', 'Kotlin', 'SQL'] },
      { label: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Ionic', 'Expo / React Native'] },
      { label: 'Backend', items: ['FastAPI', 'NestJS', 'Node.js', 'Spring Boot', 'Flask'] },
      { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase'] },
      { label: 'Data & observability', items: ['Kafka', 'Spark', 'ETL', 'Data Warehouse', 'Grafana'] },
      { label: 'Cloud', items: ['AWS (EC2, S3, Lambda, Glue)', 'Google Cloud'] },
      { label: 'DevOps', items: ['GitHub Actions', 'GitLab CI/CD', 'Bitbucket CI/CD', 'VPS'] },
      { label: 'Blockchain & cryptography', items: ['Solana (cNFTs)', 'Zero-knowledge proofs (RISC Zero)', 'ML-DSA'] },
      { label: 'AI tools', items: ['Claude Code', 'GitHub Copilot', 'OpenCode'] },
    ],
    educationHeading: 'Education',
    education: {
      degree: 'Computer Science Engineering (Ingeniería Civil Informática)',
      school: 'Universidad de La Frontera',
      period: '2021 — Present',
    },
  },
};
