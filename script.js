/* =============================================================
   CARL MASTERS PORTFOLIO — script.js
   ============================================================= */
'use strict';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* =============================================================
   DATA
   ============================================================= */

const projects = [
  {
    title: 'This Portfolio',
    term: 'this site',
    desc: 'Built with AI-assisted development while learning HTML, CSS, and JavaScript, with animations, responsive layout, and all. A project that\'s also the thing showing you the project.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://carlmasters.com'
  },
  {
    title: 'Freelance English Teacher Site',
    term: 'client site',
    desc: 'A business website built for a freelance English teacher, with services and a Formspree-powered contact form. My first project built for a real client.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Formspree'],
    link: 'https://kadysenglish.com'
  },
  {
    title: 'TabeTalk (Builders Weekend 2026)',
    term: 'AI bill splitting (Builders Weekend 2026)',
    desc: 'Built with a 5-person team at Builders Weekend 2026, this AI-powered dining app uses voice samples and real-time voice recognition to track who ordered what, then auto-assigns check items after the bill is scanned so each guest can pay their share seamlessly.',
    tech: ['Voice AI', 'APIs', 'Real-time Processing'],
    link: null
  },
  {
    title: 'FocusHear (SDGs to Startups 2026 — 1st Place)',
    term: 'assistive comms (1st place, SDGs to Startups)',
    desc: 'Built in 48 hours at the SDGs to Startups Hackathon, FocusHear is a real-time assistive communication platform for people with hearing loss. Lets users tap a face to hear only that person, bridges sign language via hand tracking, and provides color-coded live speaker transcription.',
    tech: ['Voice AI', 'ElevenLabs', 'Assistive Technology', 'Real-time Transcription'],
    link: 'https://focus-hear-app.vercel.app/'
  },
  {
    title: 'NóiFlow AI',
    term: 'AI workspace for English teachers',
    desc: 'A teacher-controlled AI workspace for English classes in Vietnam. It turns lesson vocabulary into bilingual flashcards, readings, and speaking prompts, and teachers review every AI draft before students see it. Analytics surface each class\'s weakest words.',
    tech: ['Supabase', 'OpenAI API', 'Vercel'],
    link: 'https://noiflow-ai.vercel.app'
  },
  {
    title: 'G2 Smart Glasses Translator',
    term: 'live VI-to-EN captions on smart glasses',
    desc: 'Live Vietnamese-to-English translation for Even Realities G2 smart glasses, whose built-in translator doesn\'t support Vietnamese. English appears in the heads-up display about one second behind the speaker. A Cloudflare Worker relay keeps the OpenAI key server-side and rejects clients without a shared relay secret, because browsers can\'t attach auth headers to WebSocket connections.',
    tech: ['OpenAI Realtime API', 'Cloudflare Workers', 'Wearables'],
    link: 'https://github.com/carlmasters02/g2-vi-en-realtime'
  },
  {
    title: 'AEGIS Threat Dashboard',
    term: 'live threat-intel globe',
    desc: 'A live SOC-style dashboard that maps five public threat-intelligence feeds (Cloudflare Radar, ransomware.live, CISA KEV, SANS ISC DShield, abuse.ch) onto a 3D globe. Nothing is simulated; when a source is down, its panel says so. A Cloudflare Worker caches every feed on a 5-minute refresh to respect upstream rate limits.',
    tech: ['Cloudflare Workers', 'Threat Intelligence', 'Data Visualization'],
    link: 'https://aegisthreatdashboard.com'
  },
  {
    title: 'AI Wargame (Tokyo Agent Hackathon)',
    term: 'LLM attacker vs defender sim',
    desc: 'Built solo at the Tokyo Agent Hackathon. Two LLM agents, a DeepSeek attacker and a Kimi defender, compete over a simulated corporate network stored as a Neo4j graph, with every match streamed to a live dashboard. Pure simulation: no exploit code and no real traffic. Ran 100 seeded matches to tune the balance.',
    tech: ['Python', 'Neo4j', 'LLM APIs'],
    link: 'https://github.com/carlmasters02/ai-wargame'
  },
  {
    title: 'PickYourLinux',
    term: 'distro-picker quiz',
    desc: 'A guide for people new to Linux or looking for a new distro. I struggled to pick one when I started out, so I built the tool I wish I\'d had. A multiple-choice quiz uses filter questions to narrow 56 distros down to the one that fits you best and recommends a specific edition. An interactive family tree also shows how each distro descends from Debian, Fedora, or Arch.',
    tech: ['JavaScript', 'D3.js', 'Linux'],
    link: 'https://pickyourlinux.com'
  },
  {
    title: 'PatchSwarm (Agent Forge AI Hackathon)',
    term: 'exploit-proven CVE patching',
    desc: 'Built at the November Agent Forge AI Hackathon. An agent swarm that proves which CVEs in a codebase are actually exploitable by attacking the project in a Daytona sandbox, patches them, re-runs the same attack to confirm the fix, has a Qwen model on Nosana review the diff, and opens a pull request only after a human approves.',
    tech: ['Python', 'AgentField', 'Daytona', 'Vulnerability Triage'],
    link: 'https://github.com/carlmasters02/patch-swarm'
  },
  {
    title: 'RoomLedger (Daytona HackSprint Tokyo)',
    term: 'photo-to-insurance ledger',
    desc: 'Built at Daytona HackSprint Tokyo. Turns photos of your home into a claim-ready contents ledger and an earthquake fix list. Each room runs in its own disposable Daytona sandbox that strips GPS and EXIF data before an open Qwen vision model on Nosana identifies and values each item.',
    tech: ['Python', 'Daytona', 'Nosana', 'Computer Vision'],
    link: 'https://github.com/carlmasters02/room-ledger'
  },
  {
    title: 'Komainu (Agent Harness Build Night)',
    term: 'security-first coding agent',
    desc: 'A security-first coding agent built on OpenCode. It assumes a prompt injection will eventually fool the model and puts six layers around it: an OS sandbox, a check on every command and URL, taint tracking once untrusted content enters the session, secret redaction, a vulnerability scan on every file the agent writes, and a tamper-evident audit log. It also remembers misbehaving sources across projects and checks pasted images for hidden prompt injections. In a 15-attack benchmark that assumes the model fully obeys the attacker, none succeed silently.',
    tech: ['TypeScript', 'OpenCode', 'Sandboxing', 'Neo4j'],
    link: 'https://github.com/carlmasters02/komainu'
  },
  {
    title: 'Humagination (TUJ Fall 2026 Hackathon)',
    term: 'AI-free learning and creation platform',
    desc: 'Built with a team of four at TUJ\'s two-day "Anti-AI" hackathon. A learning and creative platform that runs on zero AI: a step-by-step math and code tutor that points out mistakes without giving the answer, a writing editor that records how a piece was written to prove a human made it, and a space to share art, writing, and music. Everything is plain code: solvers, hash chains, and Ed25519 digital signatures.',
    tech: ['TypeScript', 'Next.js', 'Supabase', 'Digital Signatures'],
    link: 'https://humagination.vercel.app/'
  },
  {
    title: 'Echo Chamber (GEMAI #002 Game Night)',
    term: 'platformer where you fight your past self',
    desc: 'A gravity-defying action platformer where your greatest enemy is yourself. Every successful escape is recorded, and in the next round you become your corrupted reflection, tasked with eliminating your previous self before it reaches the exit. The roles keep alternating and the recordings keep stacking, so the better you play, the more dangerous your enemy becomes. Built in Base44 and submitted to the Base44 × Nitro Game Jam.',
    tech: ['Base44', 'Game Development'],
    link: 'https://echo-chamber.base44.app/'
  },
  {
    title: 'meritPass (NextGen Hackacase 2026 — 2nd Place, Build Phase)',
    term: 'skills-based hiring for intl. students',
    desc: 'Placed 2nd in the build phase of NextGen Hackacase 2026 (Case A: Beyond Borders, Japan\'s Workforce Transformation). It turns an employer\'s job description into a short, practical assessment, flags requirements like JLPT gates or "native Japanese" wording that may screen out capable international students, and gives employers reviewable evidence of what each candidate can do. Students apply in 15 languages and keep their legal name exactly as written. AI never decides: there is no ranking and no overall score, and a person makes every call. Built in under 24 hours as the team\'s primary developer.',
    tech: ['TypeScript', 'Next.js', 'Supabase', 'LLM APIs', 'Row-Level Security'],
    link: 'https://github.com/carlmasters02/MeritPass'
  }
];

const languages = [
  { name: 'Python',     logo: 'icons/python.webp',
    desc: 'The language I reach for first. I use it across coursework and hackathon builds, from small automation scripts to the backend glue holding an API pipeline together, and it is where I do most of my security and data exploration.' },
  { name: 'C',          logo: 'icons/c.webp',
    desc: 'Where I learned what the machine is actually doing. Coursework in C covers manual memory management, pointers, and how data really sits in memory, which is the same ground most memory-safety vulnerabilities come from. It made me read code far more carefully.' },
  { name: 'Java',       logo: 'icons/java.webp',
    desc: 'Where object-oriented design became concrete for me. Coursework in Java covers class hierarchies, interfaces, and the patterns built on top of them, and its strictness has been useful precisely because it forces structure before anything will run.' }
];

const hackathons = [
  {
    medal: 'gold',
    name: 'UI/UX Hackathon — 1st Place',
    desc: 'A local hackathon at Temple University Japan. Our team fixed a deliberately broken website and presented the redesign to judges, winning 1st place. No shipped product; the deliverable was the presented redesign.',
    tags: ['UI/UX Design', 'Presentation', 'Teamwork'],
    team: 'Temple University Japan team.'
  },
  {
    name: 'Builders Weekend 2026 Hackathon',
    desc: 'Built an AI-powered dining app that removes the chaos of splitting restaurant bills. Guests sign in, provide a voice sample, and the app listens in real time during ordering to identify who ordered each item. When the check arrives, the host scans the bill, costs are assigned automatically, and everyone pays their share hands-free.',
    tags: ['Voice AI', 'Real-time Recognition', 'Bill Splitting Automation', 'Team Collaboration'],
    team: 'Carl Masters, Bhushith Gujjala Hari, Kseniya Chadovich, Kevin Beutler, and Fangyan Fu.'
  },
  {
    medal: 'gold',
    name: 'SDGs to Startups Hackathon 2026 — 1st Place',
    desc: 'Built FocusHear in 48 hours, a real-time assistive communication platform giving deaf and hard-of-hearing users the ability to choose whose voice they hear in any environment. Tackled SDG 10: Reduced Inequalities. Features: Selective Listening (tap a face, hear only that person), Sign Language Bridge (ASL fingerspelling via hand tracking), and Chat Mode (voice-enrolled speaker diarization with color-coded log).',
    tags: ['Voice AI', 'Assistive Technology', 'Accessibility', 'ElevenLabs', 'Speaker Diarization', 'Sign Language Bridge'],
    team: 'Carl Masters (lead engineer), Cassady Mead (core contributor; trained the sign-language recognition model), Juthathip (Jenny) Loedsinaudom, and Thiago Komeno.'
  },
  {
    name: 'OpenAI x Tokyo AI Hackathon — Build with OpenAI',
    desc: 'Brought a massively rebuilt FocusHear to an invite-only Build with OpenAI event hosted by OpenAI and Tokyo AI. Since the SDGs to Startups prototype, the app went through a full architecture rebuild: a GPT-4o + ElevenLabs Scribe AI pipeline, Supabase Auth with Stripe billing, saved voice and face profiles with automatic in-session recognition, a sound-alert and live-translation system, and an ONNX-based LSTM sign-language model trained by teammate Cassady Mead. Advanced to the first round against a strong field of international teams.',
    tags: ['Voice AI', 'GPT-4o', 'ElevenLabs Scribe', 'Sign Language Recognition', 'Supabase Auth', 'Stripe Billing'],
    team: 'Carl Masters (lead engineer), Cassady Mead (core contributor; trained the sign-language recognition model), Juthathip (Jenny) Loedsinaudom, and Thiago Komeno.'
  },
  {
    name: 'ai& × Moonshot Tokyo Hackathon Night',
    desc: 'A single-evening hackathon built around Kimi K2.7 Code, Moonshot\'s agentic coding model, running on ai&\'s inference platform. A good opportunity to build and learn on a new inference stack, and to experiment with Chinese open source models I had not worked with before.',
    tags: ['Kimi K2.7 Code', 'ai& Inference', 'Open Source Models', 'Rapid Prototyping'],
    team: 'Carl Masters, Ruoan Li, Hina \u2018Ai\u2019 Sekine, and Thiago Komeno.'
  },
  {
    name: 'Agent Forge AI Hackathon (July)',
    desc: 'A one-day hackathon building production-ready AI agents themed around Tokyo and Japanese culture. Every build had to integrate at least one partner platform, so most of the day went into learning unfamiliar tooling across GPU infrastructure, model APIs, and agentic coding environments.',
    tags: ['AI Agents', 'GPU Infrastructure', 'Model APIs', 'Agentic Coding'],
    team: 'Entered solo.'
  },
  {
    name: 'Tokyo Agent Hackathon (+81 Builders)',
    desc: 'A one-day hackathon hosted by +81 Builders with Neo4j and ai& as sponsors, on an open-innovation theme: build anything with AI that actually works by sundown. Built AI Wargame, a live simulation where two LLM agents, a DeepSeek attacker and a Kimi defender, compete over a simulated corporate network stored in Neo4j, with ai& serving both models and every match streamed to a live dashboard. Pure simulation: no exploit code and no real traffic.',
    tags: ['AI Agents', 'Neo4j', 'Attacker vs Defender Simulation'],
    team: 'Entered solo.'
  },
  {
    name: 'Agent Forge AI Hackathon (November)',
    desc: 'The second Agent Forge, co-hosted by AI Builders and Plug and Play Japan with AgentField, Daytona, Tavily, and Nosana as stack partners. Built PatchSwarm, an agent swarm that proves which CVEs in a codebase are actually exploitable by attacking the project in a Daytona sandbox, patches them, re-runs the same attack to confirm the fix, has a Qwen model on Nosana review the diff, and opens a pull request only after a human approves.',
    tags: ['AI Agents', 'Vulnerability Triage', 'AgentField', 'Daytona'],
    team: 'Entered solo.'
  },
  {
    name: 'Daytona HackSprint Tokyo',
    desc: 'A short-format hackathon from AI Builders with Daytona as title sponsor. Built RoomLedger, which turns photos of your home into a claim-ready contents ledger for insurance and an earthquake fix list. Each room is processed in its own disposable Daytona sandbox that strips GPS and EXIF data before an open Qwen vision model on Nosana identifies and values each item.',
    tags: ['Daytona', 'Nosana', 'Computer Vision', 'Privacy'],
    team: 'Carl, Kirill, Sususu, and Mei.'
  },
  {
    name: 'Agent Harness Build Night (+81 Builders)',
    desc: 'A build night about the harness around an agent rather than the model: the loop, the tools, memory, permissions, and how you check the work. Built Komainu, a security-first coding agent on OpenCode that assumes the model can be fooled by a prompt injection and puts six layers of protection around it, from an OS sandbox to a tamper-evident audit log.',
    tags: ['AI Agents', 'Agent Security', 'Sandboxing', 'Prompt Injection Defense'],
    team: 'Carl and Sususu.'
  },
  {
    name: 'TUJ Fall 2026 Hackathon (Anti-AI)',
    desc: 'TUJ\'s biggest hackathon yet, run over two days by the TUJ Computer Science Academic Society. The "Anti-AI" theme meant no AI anywhere in the backend logic, in response to the water use and carbon emissions of AI data centers. Built Humagination, a learning and creative platform that runs on zero AI: a math and code tutor that never gives the answer, a writing editor that proves a human wrote the piece, and a space to share art, writing, and music.',
    tags: ['Anti-AI', 'EdTech', 'Content Provenance', 'Next.js'],
    team: 'Carl Masters, Bristy Das, Rishika Bajaj, and Marquise Silva.'
  },
  {
    name: 'GEMAI #002 Game Night (Base44)',
    desc: 'A game-building night sponsored by Base44: 60 minutes to build a playable game, then demos and a vote, as a lead-in to the Base44 × Nitro Game Jam. Built Echo Chamber, a gravity-flipping action platformer where every escape is recorded and next round you play your corrupted reflection, hunting your previous self before it reaches the exit. Submitted to the Game Jam.',
    tags: ['Base44', 'Game Development', 'Rapid Prototyping'],
    team: 'Entered solo.'
  },
  {
    medal: 'silver',
    name: 'NextGen Hackacase 2026 — 2nd Place (Build Phase)',
    desc: 'A two-day business case and hackathon hosted by Tokyo Student Network and Deloitte Tohmatsu Venture Support: an idea phase on day one to analyze a real business problem and pitch a solution, and a build phase on day two judged on the working application, each with its own top three finalists. On Case A, Beyond Borders: Japan\'s Workforce Transformation, we built meritPass, which turns a job description into a practical assessment and flags requirements that may screen out capable international students. Placed 2nd in the build phase.',
    tags: ['Business Case', 'HR Tech', 'Next.js', 'ai&'],
    team: 'Carl Masters, Jason Spond, Bristy Das, and Snigdha.'
  }
];

const skillData = {
  /* Same three entries as the About counter, so both read from one list. */
  'Languages': Object.fromEntries(languages.map(l => [l.name, l.desc])),
  'Platforms & APIs': {
    'Supabase':           'The backend I build on most. FocusHear and NóiFlow AI both run on it, and so do the comments on this site\'s articles. In FocusHear I used Supabase Auth for sign-in and defined row-level security rules so each user\'s saved voice and face data stays private to them.',
    'Vercel':             'Where FocusHear and NóiFlow AI are hosted. It takes a project from a working build to a live URL quickly, which matters most when a demo is only hours away.',
    'Cloudflare Workers': 'Small server-side functions that run on Cloudflare\'s network. AEGIS uses one to cache five threat-intelligence feeds on a 5-minute refresh, and my G2 smart glasses translator uses one as a relay that keeps the OpenAI key server-side.',
    'Git':                'Version control across everything I build. I work in branches, keep commits scoped to a single change, and have resolved real conflicts on team projects under hackathon time pressure, which is where commit hygiene stops being theoretical.',
    'GitHub':             'Where my work lives and where team collaboration happens: pull requests, issues, and reviews during hackathons, plus hosting for this site. Reading through other repositories there has taught me nearly as much as writing my own code.',
    'OpenAI API':         'GPT-4o runs the language side of the FocusHear rebuild, OpenAI models turn lesson vocabulary into flashcards, readings, and speaking prompts in NóiFlow AI, and the OpenAI Realtime API streams live Vietnamese-to-English translation in my G2 smart glasses translator. API keys stay on a server, never in the browser.',
    'Anthropic API':      'Anthropic\'s API for the Claude family of models.',
    'Gemini API':         'Google\'s API for the Gemini family of models.',
    'ElevenLabs API':     'ElevenLabs Scribe handles speech-to-text in FocusHear, including speaker diarization, so each line of a live transcript is tagged with who said it.'
  },
  'Systems': {
    'Linux (Fedora, Kali, Whonix, Tails)': 'Fedora is my daily driver. Kali covers security tooling, while Whonix and Tails are for privacy and anonymity work. Each is built around different tradeoffs, and moving between them has made me comfortable with package management, permissions, and the command line.',
    'Command line':                        'Where a lot of the actual work happens. Navigation, file and process management, package tooling, and Git are all faster for me in a shell than a GUI, and it stops being a preference once you are working with security tooling.',
    'virt-manager':                        'My main tool for running virtual machines on Linux, on top of KVM and QEMU. I run Kali and Whonix as VMs, which keeps security tooling and anonymity work isolated from the system I actually depend on.'
  },
  'Security': {
    'COMSEC / KMI':                 'As a Key Management Infrastructure (KMI) Custodian in the Marine Corps, I safeguarded, loaded, and accounted for COMSEC key material on AN/PRC-117G and AN/PRC-152 radios. Handling cryptographic keys is all procedure and accountability, with no room for shortcuts.',
    'Operational Security (OPSEC)': 'Practiced across radar and intelligence operations in the Marine Corps: keeping details about operations, equipment, and personnel from adding up to something an adversary could use. The same mindset shapes how I approach my own privacy.'
  }
};

/* Descriptions for the clickable tag bubbles on timeline cards. */
const skillDefinitions = {
  'Python': 'Developed automation scripts, data tools, and web applications using Python. Experienced with core libraries and applying Python to solve practical programming problems.',
  'C': 'Built efficient, low-level programs with a focus on memory management, pointers, and systems-level thinking. Used extensively in coursework and personal projects.',
  'Java': 'Applied object-oriented principles through Java coursework, building familiarity with class hierarchies, interfaces, and foundational design patterns.',
  'JavaScript': 'Created dynamic, interactive web experiences with modern JavaScript. Skilled in DOM manipulation, asynchronous programming, and integrating APIs for responsive UIs.',
  'HTML': 'Structured accessible, semantic web pages and applications. Strong understanding of HTML5 standards and best practices for SEO and usability.',
  'CSS': 'Styled responsive layouts with CSS, including Flexbox, Grid, and animations.',
  'Git': 'Managed source code and collaborated on projects using Git. Experienced with branching, merging, and resolving conflicts in team environments.',
  'Supabase': 'Used Supabase as a hosted Postgres backend, covering database tables, authentication, and client-side data access. meritPass runs on Supabase Postgres and Auth, with row-level security forced on every table.',
  'Responsive Design': 'Engineered mobile-first, adaptive interfaces that deliver seamless experiences across devices. Applies best practices for accessibility and performance.',
  'DOM Manipulation': 'Updating page elements with JavaScript in response to what the user does, such as the pop-ups and animations on this site.',
  'Flexbox / Grid': 'Utilized CSS Flexbox and Grid to create complex, responsive layouts that adapt to any screen size.',
  'Web Forms': 'Developed accessible, user-friendly web forms with validation and dynamic feedback for optimal user experience.',
  'Network Security': 'Studying how to protect networks from intrusion, unauthorized access, and attacks. Covers firewalls, VPNs, IDS/IPS, and secure network architecture.',
  'Ethical Hacking': 'Learning offensive security techniques used by penetration testers to find and report vulnerabilities before malicious actors can exploit them.',
  'Algorithms & Data Structures': 'Studied the core building blocks of efficient software: sorting, searching, recursion, trees, graphs, and complexity analysis, forming the theoretical backbone of computer science.',
  'Discrete Mathematics': 'Completed coursework in logic, sets, proofs, combinatorics, and graph theory, the mathematical language that underlies algorithms, cryptography, and computer architecture.',
  'Object-Oriented Programming': 'Applied OOP principles including encapsulation, inheritance, and polymorphism to design modular, maintainable software across multiple languages.',
  'Version Control (Git)': 'Used Git for source control across academic and personal projects. Comfortable with branching, merging, commits, and collaborative workflows on GitHub.',
  'Problem Solving': 'Approaches technical challenges methodically, breaking down problems, testing assumptions, and iterating toward clean, effective solutions.',
  'Tokyo Campus': 'Pursuing a Cybersecurity degree at Temple University Japan in Tokyo, gaining both technical education and the perspective that comes with studying internationally.',

  'Mathematics': 'Built a strong foundation in mathematics through algebra, geometry, and pre-calculus, providing the quantitative reasoning skills essential for cybersecurity and engineering.',
  'English': 'Developed strong written and verbal communication skills through essay writing, literature analysis, and public speaking, abilities that translate directly into technical documentation and team collaboration.',
  'Science': 'Studied biology, chemistry, and physics, building the analytical mindset and hypothesis-driven thinking that underpins problem solving in technical fields.',
  'Critical Thinking': 'Developed the ability to analyze complex situations, identify root causes, and reason through to effective solutions, a skill applied equally in academic study, military operations, and software development.',
  'Time Management': 'Consistently balanced competing priorities across coursework, extracurriculars, and personal responsibilities, developing the organizational discipline carried into every role since.',

  'Leadership': 'Led and mentored fellow Marines in high-stakes operational environments. Responsible for guiding team performance, maintaining standards, and ensuring mission success under pressure.',
  'Teamwork': 'Operated as a core member of a cohesive military unit, where coordinated execution and mutual accountability were not optional; they were mission-critical.',
  'Discipline': 'Instilled with the rigorous personal and professional discipline of the United States Marine Corps, establishing standards of reliability, precision, and commitment that define every undertaking.',
  'Radar Employment & Maintenance': 'Trained and experienced in the full operational lifecycle of military counterfire and ground surveillance radar systems, from site selection and emplacement to calibration, operation, and displacement under field conditions.',
  'Instructional Skills': 'Formally trained and certified to teach, coach, and evaluate other Marines. Delivered structured instruction in both classroom and live-fire environments, adapting to individual learning needs.',
  'Cryptographic Key Management': 'Held a secondary billet as a Key Management Infrastructure (KMI) Custodian, responsible for the secure handling, accountability, loading, and destruction of highly sensitive military cryptographic keying material in accordance with strict NSA-mandated procedures.',
  'Operational Security': 'Practiced and enforced OPSEC across all radar and intelligence operations, ensuring sensitive battlefield data, equipment, and personnel were protected from adversarial exploitation.',
  'High-Pressure Decision Making': 'Routinely made time-critical decisions in fast-moving, high-consequence operational environments, tracking live fire missions, managing radar assets, and coordinating counterfire data with minimal margin for error.',
  'Curriculum Development': 'Designed and structured marksmanship training curricula as a certified Combat Marksmanship Trainer, tailoring programs of instruction to unit needs and Marine Corps standards.',

  'Voice AI': 'Integrated voice recognition and speaker identification technologies to build real-time audio processing pipelines capable of identifying individual speakers in live environments.',
  'Real-time Recognition': 'Built systems that process audio input in real time, matching spoken orders to individual users on the fly without human intervention.',
  'Bill Splitting Automation': 'Designed the core logic of an automated dining payment system that tracks what each person ordered and calculates individual totals without manual input at checkout.',
  'API Integration': 'Integrated multiple third-party APIs, including voice, payment, and AI services, into a unified application workflow under hackathon time pressure.',
  'Payment Workflows': 'Implemented end-to-end payment processing flows, enabling seamless per-person billing tied directly to voice-recognized order data.',
  'Rapid Prototyping': 'Delivered a fully functional product concept within the tight constraints of a competitive hackathon, prioritizing core functionality and demo readiness.',
  'Cross-functional Teamwork': 'Collaborated with teammates across different skill sets and backgrounds, dividing responsibilities efficiently to ship a cohesive product under deadline.',
  'Product Design': 'Contributed to the overall product vision, user flow, and feature set of a novel AI application, balancing technical feasibility with a compelling user experience.',
  'Deadline Management': 'Executed under strict hackathon time limits, making fast prioritization calls to ensure a working, presentable product by the submission deadline.',
  'Team Collaboration': 'Worked closely with a multi-person team to build, test, and present a fully functioning AI application, coordinating across design, development, and integration tasks.',

  'UI/UX Design': 'Applied user interface and user experience design principles to create intuitive, visually clean interfaces. Focused on reducing friction and improving the overall user journey.',
  'Prototyping': 'Built interactive prototypes to rapidly validate design concepts and gather feedback before committing to final implementation.',
  'User-Centered Design': 'Placed the end user at the center of every design decision, researching user needs, mapping flows, and iterating on feedback to produce interfaces people actually want to use.',
  'Wireframing': 'Created low and mid-fidelity wireframes to establish layout, structure, and user flow before applying visual design, saving time and aligning the team early.',
  'Visual Hierarchy': 'Applied principles of visual weight, contrast, spacing, and typography to guide the user\'s eye and communicate information clearly without clutter.',
  'Iterative Design': 'Refined designs through continuous feedback cycles, improving usability and aesthetics with each iteration rather than locking in a single approach.',
  'Presentation Skills': 'Presented the team\'s design concept and rationale clearly and confidently to judges, articulating design decisions and demonstrating the prototype under competitive conditions.',
  'Competitive Problem Solving': 'Thrived in a competitive, time-boxed environment by staying focused, adapting quickly to constraints, and delivering a polished solution that earned first place.',

  'Assistive Technology': 'Designed and built tools that extend the capabilities of people living with disabilities. FocusHear was built specifically for the 430 million people worldwide with disabling hearing loss who have never had the ability to selectively listen to one speaker in a noisy environment.',
  'Accessibility': 'Committed to building software that works for everyone, including people with disabilities. Applied accessibility-first thinking to every design and engineering decision in FocusHear.',
  'ElevenLabs': 'Integrated ElevenLabs\' Scribe API for high-accuracy real-time speech transcription and their speaker diarization API to identify and label individual speakers in multi-person conversations.',
  'ElevenLabs Scribe': 'Used the ElevenLabs Scribe API as the transcription backbone of FocusHear, delivering high-accuracy real-time speech-to-text with latency low enough for live conversation.',
  'Speaker Diarization': 'Used ElevenLabs\' diarization system to automatically detect who is speaking on every conversational turn, enabling color-coded live transcripts where each speaker is always clearly identified.',
  'Sign Language Bridge': 'Built a real-time hand position tracking system that maps hand shapes to ASL fingerspelling letters, displayed alongside live captions so users who communicate through sign are never excluded from the conversation.',
  'Sign Language Recognition': 'FocusHear recognizes sign language with an ONNX-based LSTM model trained by teammate Cassady Mead, replacing the earlier demo classifier.',
  'Real-time Transcription': 'Implemented live speech-to-text transcription using ElevenLabs Scribe, delivering high-accuracy captions in real time with low enough latency to be usable in actual conversations.',
  'SDG 10': 'Built FocusHear in direct response to UN Sustainable Development Goal 10: Reduced Inequalities, specifically the inequality faced by 430 million people with disabling hearing loss who lack access to selective listening technology that hearing people take for granted.',
  'GPT-4o': 'Used GPT-4o as the reasoning layer of the rebuilt FocusHear pipeline, handling intent detection, tone classification, and live caption translation.',
  'Supabase Auth': 'Implemented full authentication with Supabase Auth, supporting email/password sign-in alongside Google OAuth.',
  'Python Programming': 'Completed coursework in Python, the language I reach for first in both coursework and hackathon builds.',
  'C Programming': 'Completed coursework in C covering manual memory management, pointers, and how data actually sits in memory.',
  'Object-Oriented Programming (Java)': 'Completed coursework in object-oriented programming in Java, covering class hierarchies, interfaces, and the design patterns built on top of them.',
  'OpenAI API': 'OpenAI\'s models power NóiFlow AI, turning lesson vocabulary into bilingual flashcards, readings, and speaking prompts for teachers to review.',
  'Precalculus': 'Completed coursework in functions, transformations, and the groundwork for calculus.',
  'Calculus I (in progress)': 'Currently taking Calculus I, covering limits, derivatives, and an introduction to integrals.',
  'Formspree': 'A hosted form backend. The contact form on kadysenglish.com submits through Formspree, so a static HTML, CSS, and JavaScript site can take messages without a server of its own.',
  'Neo4j': 'A graph database. AI Wargame stores its simulated corporate network in Neo4j, and Komainu can sync its threat memory to it so one person\'s catch protects a whole team.',
  'LLM APIs': 'Model APIs used to run AI agents. AI Wargame pits a DeepSeek attacker against a Kimi defender, both served through ai&\'s inference API. meritPass also runs on ai&: it analyzes job requirements, generates assessments, and scores each answer in two independent passes, with every output checked against a strict schema before it is used.',
  'Vercel': 'Hosting and deployment platform behind FocusHear and NóiFlow AI.',
  'Cloudflare Workers': 'Serverless functions running on Cloudflare\'s network. Used to cache public threat-intelligence feeds for AEGIS and to run the relay that keeps the OpenAI key off the client for the G2 translator.',
  'Threat Intelligence': 'Public data on active threats: exploited vulnerabilities, ransomware activity, attack traffic, and malware infrastructure. AEGIS pulls five such feeds, including CISA\'s Known Exploited Vulnerabilities catalog.',
  'Data Visualization': 'Turning raw data into something readable at a glance. AEGIS plots live threat-intelligence feeds onto a 3D globe in the style of a security operations center dashboard.',
  'OpenAI Realtime API': 'OpenAI\'s low-latency streaming API for speech, used for live Vietnamese-to-English translation that lands about one second behind the speaker.',
  'D3.js': 'A JavaScript library for data-driven graphics. PickYourLinux uses its force layout to draw the interactive family tree of 56 Linux distros.',
  'Linux': 'My daily environment, across Fedora, Kali, Whonix, and Tails. PickYourLinux grew out of how hard it was to choose a distro when I first switched.',
  'Wearables': 'Building for hardware worn on the body. The G2 translator targets Even Realities G2 smart glasses, showing translated text in their heads-up display.',
  'TypeScript': 'JavaScript with static types. Komainu\'s security engine and its OpenCode plugin are written in TypeScript and type-checked against the real OpenCode plugin API, Humagination is TypeScript from its Next.js app down to its shared math and provenance logic, and meritPass uses strict TypeScript with shared Zod contracts that both its API and its AI outputs must pass.',
  'Sandboxing': 'Running code where it cannot reach what it should not. Komainu runs every shell command an agent issues inside an OS sandbox (bubblewrap on Linux, Seatbelt on macOS), with credential files unreadable, writes limited to the project, and network access behind a domain allowlist.',
  'Prompt Injection Defense': 'Protecting an AI agent from instructions hidden in the content it reads, such as a poisoned README or web page. Komainu does not trust detection alone: once untrusted content enters a session, risky actions need human approval, and the sandbox limits the damage if the model is fooled anyway.',
  'Daytona': 'Disposable cloud sandboxes for running untrusted code. PatchSwarm runs real exploits inside them so they never touch the host, and RoomLedger gives each room photo its own sandbox that is destroyed afterwards.',
  'Nosana': 'A decentralized GPU network for running open models. PatchSwarm uses a Qwen model on Nosana as an independent patch reviewer, and RoomLedger uses an open Qwen vision model there to identify and value items.',
  'Computer Vision': 'Getting structured information out of images. RoomLedger detects household items in room photos, draws numbered boxes around them, and estimates what each one is worth.',
  'AgentField': 'An open-source control plane for AI agents. Every step of PatchSwarm is an AgentField reasoner, so each request is routed, traced, and recorded.',
  'Vulnerability Triage': 'Deciding which security findings actually matter. PatchSwarm triages by proof: a CVE counts as exploitable only if a real attack against the project succeeds in a sandbox.',
  'Base44': 'An AI app builder that generates a full-stack web app, from frontend to database to hosting, from a natural-language description. Echo Chamber was built and published with it.',
  'Game Development': 'Designing and building playable games. Echo Chamber turns your own past runs into the enemy, so the core challenge is balancing a mechanic that gets harder the better the player gets.',
  'Next.js': 'A React framework for full-stack web apps. Humagination runs on the Next.js App Router, with trust-sensitive checks like certificate signing kept in server routes. meritPass is a Next.js 16 app whose 52 API routes each validate input and check authorization before touching any data.',
  'Row-Level Security': 'Database rules that decide which rows each user can read or change, enforced by Postgres itself rather than by app code. meritPass forces it on all 36 tables, so an employer can only ever see their own applicants even if an app route has a bug, and pgTAP tests check the rules.',
  'Digital Signatures': 'Cryptographic proof that data came from a specific key and was not altered. Humagination replays a piece of writing\'s hash-chained edit history on the server, then signs a human-made certificate with Ed25519 that anyone can verify.',
  'Stripe Billing':'Integrated Stripe to handle Pro subscription billing, including checkout flow and subscription state.',
  'Production Security': 'Applied production security practices across the rebuild: server-side secret handling, authenticated API routes, and least-privilege data access.'
};

/* Logos keyed by skill name. Languages are derived from the list above so
   they stay in one place; tools are declared here since they have no
   counterpart in the About modal. */
const skillLogos = {
  ...Object.fromEntries(languages.map(l => [l.name, l.logo])),
  'Supabase':           'icons/supabase.webp',
  'Vercel':             'icons/vercel.webp',
  'Cloudflare Workers': 'icons/cloudflare-workers.webp',
  'Git':                'icons/git.webp',
  'GitHub':             'icons/github.webp',
  'OpenAI API':         'icons/openai-api.webp',
  'Anthropic API':      'icons/anthropic-api.webp',
  'Gemini API':         'icons/gemini-api.webp',
  'ElevenLabs API':     'icons/elevenlabs-api.webp',
  'Linux (Fedora, Kali, Whonix, Tails)': 'icons/linux.webp',
  'Command line':       'icons/terminal.webp',
  'virt-manager':       'icons/virt-manager.webp'
};

/* Warm every logo while the page is idle so a modal never opens to empty
   slots on first click. ~45KB total. */
const preloadLogos = () => {
  Object.values(skillLogos).forEach(src => { new Image().src = src; });
};
if ('requestIdleCallback' in window) requestIdleCallback(preloadLogos);
else window.addEventListener('load', preloadLogos);

/* Certifications.
   Drop the certificate file in certs/ and add an entry below.

     name     required — shown on the card and as the modal title
     issuer   required — shown under the name
     category required — must match a tab: Google | CS50 | CompTIA | Other
     file     required — path to the certificate
     preview  optional — image shown on the card and in the modal instead of
                         rendering `file`; `file` stays the linked document
     url      optional — issuer verification page, linked from the modal

   `file` accepts any image the browser can draw (.jpg .jpeg .png .webp .avif
   .gif .svg) or a .pdf. Cards and the modal detect the format from the
   extension and render accordingly, so the two can be mixed freely. */
const certs = [
  {
    name:     'Combat Marksmanship Trainer',
    issuer:   'United States Marine Corps',
    category: 'Other',
    file:     'certs/Combat_Marksmanship_Trainer_Certificate.jpeg'
  },
  {
    name:     'HITCON 2026 — Certificate of Participation',
    issuer:   'Hacks In Taiwan Conference',
    category: 'Other',
    file:     'certs/HITCON_2026_Certificate_of_Attendance.pdf',
    // pdf.js drops the recipient name from this PDF: it is set in an embedded
    // CFF CID font pdf.js cannot draw, at every version tested. Display a
    // faithful render instead; `file` still downloads the original.
    preview:  'certs/HITCON_2026_Certificate_of_Attendance.webp'
  }
];

/* =============================================================
   UNIFIED MODAL
   One overlay serves every modal on the site.
   ============================================================= */
const Modal = (() => {
  const overlay   = $('#modal');
  const card      = $('#modalCard');
  const titleEl   = $('#modalTitle');
  const bodyEl    = $('#modalBody');
  const closeBtn  = $('#modalClose');
  if (!overlay) return { open() {}, close() {}, isOpen: () => false };

  let lastFocused = null;
  const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

  function open({ title = '', size = '', render }) {
    lastFocused = document.activeElement;
    card.scrollTop = 0;
    titleEl.textContent = title;
    titleEl.hidden = !title;
    card.className = 'modal-card' + (size ? ' ' + size : '');
    bodyEl.replaceChildren();
    if (typeof render === 'function') render(bodyEl);
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    // Prefer the search input in the command palette.
    const initialFocus = bodyEl.querySelector('[autofocus]') || closeBtn;
    requestAnimationFrame(() => {
      if (isOpen() && card.contains(initialFocus)) initialFocus.focus({preventScroll:true});
    });
  }

  function close() {
    if (!overlay.classList.contains('active')) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    lastFocused = null;
  }

  const isOpen = () => overlay.classList.contains('active');

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    // Focus trap
    const items = $$(FOCUSABLE, card).filter(el => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last  = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  return { open, close, isOpen, bodyEl, titleEl };
})();

/* --- Small builders shared by the modal views --- */

function listButton({ logo, label, medal, tags, onClick }) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'list-btn';

  if (logo) {
    const img = document.createElement('img');
    img.className = 'li-logo';
    img.src = logo;
    img.alt = '';          // decorative: the label already names it
    img.decoding = 'async';
    // Not lazy: these only exist once the modal is already open, so
    // deferring the fetch would just make them pop in as you look at them.
    img.width = 24;
    img.height = 24;
    btn.appendChild(img);
  }

  const wrap = document.createElement('span');
  const text = document.createElement('span');
  text.textContent = label;
  if (medal) {
    text.dataset.medal = medal;
    const shine = document.createElement('span');
    shine.setAttribute('aria-hidden', 'true');
    shine.textContent = label;
    text.appendChild(shine);
  }
  wrap.appendChild(text);

  if (tags && tags.length) {
    const tagWrap = document.createElement('span');
    tagWrap.className = 'list-btn-tags';
    tags.forEach(t => {
      const s = document.createElement('span');
      s.textContent = t;
      tagWrap.appendChild(s);
    });
    wrap.appendChild(tagWrap);
  }

  btn.appendChild(wrap);
  btn.addEventListener('click', onClick);
  return btn;
}

function detailView(root, { title, onBack, build }) {
  root.replaceChildren();

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'modal-back';
  back.textContent = '← Back';
  back.addEventListener('click', onBack);
  root.appendChild(back);

  const h = document.createElement('div');
  h.className = 'modal-detail-title';
  h.textContent = title;
  root.appendChild(h);

  const desc = document.createElement('div');
  desc.className = 'modal-detail-desc';
  build(desc);
  root.appendChild(desc);
}

function para(text, strongLabel) {
  const p = document.createElement('p');
  if (strongLabel) {
    const s = document.createElement('strong');
    s.textContent = strongLabel + ' ';
    p.appendChild(s);
  }
  p.appendChild(document.createTextNode(text));
  return p;
}

/* =============================================================
   ABOUT STATS → MODAL
   ============================================================= */
const statViews = {
  projects: {
    title: 'Real Projects',
    items: projects,
    label: p => p.title,
    tags:  p => p.tech,
    detail: (p, desc) => {
      desc.appendChild(para(p.desc));
      desc.appendChild(para(p.tech.join(', '), 'Tech:'));
      if (p.link) {
        const wrap = document.createElement('p');
        const a = document.createElement('a');
        a.href = p.link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Visit project →';
        wrap.appendChild(a);
        desc.appendChild(wrap);
      }
    }
  },
  languages: {
    title: 'Languages',
    items: languages,
    label: l => l.name,
    logo:  l => l.logo,
    tags:  () => null,
    detail: (l, desc) => desc.appendChild(para(l.desc))
  },
  hackathons: {
    title: 'Hackathons',
    items: hackathons,
    label: h => h.name,
    tags:  h => h.tags.slice(0, 4),
    detail: (h, desc) => {
      desc.appendChild(para(h.desc));
      desc.appendChild(para(h.tags.join(', '), 'Tags:'));
      desc.appendChild(para(h.team, 'Team:'));
    }
  }
};

function openStatModal(type) {
  const view = statViews[type];
  if (!view) return;

  const renderList = (root) => {
    root.replaceChildren();
    view.items.forEach(item => {
      root.appendChild(listButton({
        logo:  view.logo ? view.logo(item) : null,
        label: view.label(item),
        medal: item.medal,
        tags:  view.tags(item),
        onClick: () => detailView(root, {
          title: view.label(item),
          onBack: () => renderList(root),
          build: desc => view.detail(item, desc)
        })
      }));
    });
  };

  Modal.open({ title: view.title, render: renderList });
}

$$('.about-stats .stat').forEach(stat => {
  stat.addEventListener('click', () => openStatModal(stat.dataset.stat));
});

/* =============================================================
   SKILL CATEGORY → MODAL
   ============================================================= */
$$('.skill-category').forEach(cat => {
  cat.addEventListener('click', () => {
    const category = cat.dataset.category;
    const skills = skillData[category];
    if (!skills) return;

    const names = Object.keys(skills);
    // All or nothing: a list where only some rows have an icon reads as
    // ragged, so logos only appear when every entry has one.
    const useLogos = names.every(name => skillLogos[name]);

    const renderList = (root) => {
      root.replaceChildren();
      names.forEach(skill => {
        root.appendChild(listButton({
          logo: useLogos ? skillLogos[skill] : null,
          label: skill,
          onClick: () => detailView(root, {
            title: skill,
            onBack: () => renderList(root),
            build: desc => desc.appendChild(para(skills[skill]))
          })
        }));
      });
    };

    Modal.open({ title: category, render: renderList });
  });
});

/* =============================================================
   TIMELINE TAG BUBBLES → DEFINITION MODAL
   ============================================================= */
document.addEventListener('click', e => {
  const tag = e.target.closest('.timeline-tags span');
  if (tag && Modal.isOpen()) {
    let note = $('.tag-note', Modal.bodyEl);
    if (!note) {
      note = document.createElement('p');
      note.className = 'tag-note';
      note.setAttribute('role', 'status');
      tag.parentElement.after(note);
    }
    note.textContent = skillDefinitions[tag.textContent.trim()] || tag.textContent;
    note.scrollIntoView({block: 'nearest'});
    return;
  }
  if (!tag) return;
  const skill = tag.textContent.trim();
  Modal.open({
    title: skill,
    size: 'modal-sm',
    render: root => {
      root.appendChild(para(skillDefinitions[skill] || 'No description available yet.'));
    }
  });
});

/* Timeline tag bubbles are interactive — make that reachable by keyboard. */
$$('.timeline-tags span').forEach(span => {
  span.tabIndex = 0;
  span.setAttribute('role', 'button');
});
document.addEventListener('keydown', e => {
  if (e.target.matches('.timeline-tags span') && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    e.target.click();
  }
});

/* =============================================================
   CERTIFICATIONS
   ============================================================= */
const certGrid          = $('#certGrid');
const certTabsEl        = $('#certTabs');
const certHamburgerWrap = $('#certTabsHamburger');
const certTabs          = $$('.cert-tab');
const certHamburgerBtn  = $('#certTabsHamburgerBtn');
const certDropdown      = $('#certTabsDropdown');
const certDropdownBtns  = certDropdown ? $$('.cert-tab-dropdown', certDropdown) : [];

/* --- Format handling ---------------------------------------------------
   A certificate arrives as either a plain image or a PDF. Every renderer
   below branches on that one fact, so the two formats can sit side by side
   in the same grid without any per-card configuration.
   ----------------------------------------------------------------------- */
const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif|svg)$/i;
const PDF_FILE   = /\.pdf$/i;

function certFileKind(path = '') {
  const clean = path.split(/[?#]/)[0];
  if (PDF_FILE.test(clean))   return 'pdf';
  if (IMAGE_FILE.test(clean)) return 'image';
  return 'unknown';
}

/* pdf.js is already on the page for the resume viewer, so certificates reuse
   it instead of shipping a second renderer. Documents are cached because a
   card thumbnail and its modal read the same file. */
const pdfCache = new Map();

function loadPdf(url) {
  if (typeof pdfjsLib === 'undefined') {
    return Promise.reject(new Error('pdf.js unavailable'));
  }
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  if (!pdfCache.has(url)) pdfCache.set(url, pdfjsLib.getDocument(url).promise);
  return pdfCache.get(url);
}

/* Draw one page at the canvas's own layout width, at device resolution so
   small print stays readable. */
function drawPdfPage(pdf, pageNum, canvas, fallbackWidth) {
  return pdf.getPage(pageNum).then(page => {
    const width = (canvas.parentElement && canvas.parentElement.clientWidth) || fallbackWidth;
    const base = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale: (width / base.width) * dpr });

    canvas.width  = viewport.width;
    canvas.height = viewport.height;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';

    return page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  });
}

/* Shown in place of artwork when a file will not load or is not a format the
   browser can draw. */
function certFallback(label) {
  const box = document.createElement('div');
  box.className = 'cert-file-fallback';
  const glyph = document.createElement('span');
  glyph.className = 'cert-file-glyph';
  glyph.textContent = '📄';
  const text = document.createElement('span');
  text.textContent = label;
  box.append(glyph, text);
  return box;
}

/* Card artwork: an <img> for images, a rendered first page for PDFs. An
   explicit `preview` always wins and is always treated as an image. */
function certThumb(cert) {
  const source = cert.preview || cert.file;
  const kind = cert.preview ? 'image' : certFileKind(source);

  if (kind === 'image') {
    const img = document.createElement('img');
    img.className = 'cert-thumb';
    img.src = source;
    img.alt = cert.name;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.replaceWith(certFallback('Preview unavailable')));
    return img;
  }

  if (kind === 'pdf') {
    const canvas = document.createElement('canvas');
    canvas.className = 'cert-thumb';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', cert.name);

    const render = () => {
      loadPdf(source)
        .then(pdf => drawPdfPage(pdf, 1, canvas, 300))
        .catch(() => canvas.replaceWith(certFallback('PDF certificate')));
    };

    // Image cards get deferred for free by loading="lazy"; a canvas needs the
    // same thing done by hand, or every visitor pays to fetch and rasterize a
    // PDF they may never scroll to. The margin mirrors the head start browsers
    // give lazy images so the page is already drawn by the time it is reached.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        render();
      }, { rootMargin: '400px' });
      observer.observe(canvas);
    } else {
      render();
    }

    return canvas;
  }

  return certFallback('Unsupported file');
}

function renderCertGrid(category = 'All') {
  if (!certGrid) return;
  certGrid.replaceChildren();

  const filtered = certs.filter(c => category === 'All' || c.category === category);

  if (!filtered.length) {
    // Nothing uploaded yet: say so once, honestly, instead of padding
    // the grid with placeholder cards.
    const card = document.createElement('div');
    card.className = 'cert-card placeholder cert-empty';
    const lock = document.createElement('div');
    lock.className = 'lock-icon';
    lock.textContent = '🔒';
    const label = document.createElement('div');
    label.className = 'classified';
    label.textContent = 'IN PROGRESS';
    const note = document.createElement('div');
    note.className = 'pending';
    note.textContent = 'Certifications are in progress and will be published here once earned.';
    card.append(lock, label, note);
    certGrid.appendChild(card);
    return;
  }

  filtered.forEach(cert => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'cert-card';

    const name = document.createElement('div');
    name.className = 'cert-name';
    name.textContent = cert.name;

    const issuer = document.createElement('div');
    issuer.className = 'cert-issuer';
    issuer.textContent = cert.issuer;

    card.append(certThumb(cert), name, issuer);
    card.addEventListener('click', () => openCertModal(cert));
    certGrid.appendChild(card);
  });
}

/* Multi-page PDFs get the same paging affordance as the resume viewer. */
function certPdfViewer(cert) {
  const wrap = document.createElement('div');
  wrap.className = 'cert-pdf-viewer';

  const stage = document.createElement('div');
  stage.className = 'cert-pdf-stage';
  const canvas = document.createElement('canvas');
  canvas.className = 'cert-modal-canvas';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', cert.name);
  stage.appendChild(canvas);
  wrap.appendChild(stage);

  const nav = document.createElement('div');
  nav.className = 'cert-pdf-nav';
  nav.hidden = true;

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'cert-pdf-btn';
  prev.textContent = '‹';
  prev.setAttribute('aria-label', 'Previous page');

  const counter = document.createElement('span');
  counter.className = 'cert-pdf-count';
  counter.setAttribute('aria-live', 'polite');

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'cert-pdf-btn';
  next.textContent = '›';
  next.setAttribute('aria-label', 'Next page');

  nav.append(prev, counter, next);
  wrap.appendChild(nav);

  let doc = null;
  let page = 1;
  let busy = false;

  function show(n) {
    if (!doc || busy) return;
    busy = true;
    page = n;
    counter.textContent = `${page} / ${doc.numPages}`;
    prev.disabled = page <= 1;
    next.disabled = page >= doc.numPages;
    drawPdfPage(doc, page, canvas, 700)
      .then(() => { busy = false; })
      .catch(() => {
        busy = false;
        stage.replaceChildren(certFallback('Could not render this certificate'));
      });
  }

  prev.addEventListener('click', () => show(page - 1));
  next.addEventListener('click', () => show(page + 1));

  loadPdf(cert.file).then(pdf => {
    doc = pdf;
    if (pdf.numPages > 1) nav.hidden = false;
    // Measure against the opened modal, not a zero-width body.
    requestAnimationFrame(() => show(1));
  }).catch(() => {
    stage.replaceChildren(certFallback('Could not load this certificate'));
  });

  return wrap;
}

/* Both formats get a way out of the modal: PDFs can run past the preview and
   images can be larger than the card allows. */
function certActions(cert) {
  const row = document.createElement('div');
  row.className = 'cert-actions';

  const open = document.createElement('a');
  open.className = 'btn btn-outline';
  open.href = cert.file;
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  open.textContent = 'Open full certificate';
  row.appendChild(open);

  if (cert.url) {
    const verify = document.createElement('a');
    verify.className = 'btn btn-primary';
    verify.href = cert.url;
    verify.target = '_blank';
    verify.rel = 'noopener noreferrer';
    verify.textContent = 'Verify';
    row.appendChild(verify);
  }

  return row;
}

function openCertModal(cert) {
  Modal.open({
    title: cert.name,
    size: 'modal-lg',
    render: root => {
      // A `preview` image stands in for the document itself. Some PDFs embed
      // fonts pdf.js cannot draw, which silently drops text from the page; a
      // faithful pre-rendered image avoids showing a certificate with pieces
      // missing, while `file` below still links to the untouched original.
      const source = cert.preview || cert.file;
      const kind = cert.preview ? 'image' : certFileKind(source);

      if (kind === 'image') {
        const img = document.createElement('img');
        img.className = 'cert-modal-img';
        img.src = source;
        img.alt = cert.name;
        img.addEventListener('error', () => img.replaceWith(certFallback('Preview unavailable')));
        root.appendChild(img);
      } else if (kind === 'pdf') {
        root.appendChild(certPdfViewer(cert));
      } else {
        root.appendChild(certFallback('Unsupported file'));
      }

      root.appendChild(para(cert.issuer));
      root.appendChild(certActions(cert));
    }
  });
}

function selectCertCategory(category) {
  certTabs.forEach(t => t.classList.toggle('active', t.dataset.category === category));
  certDropdownBtns.forEach(b => b.classList.toggle('active', b.dataset.category === category));
  renderCertGrid(category);
}

certTabs.forEach(tab => {
  tab.addEventListener('click', () => selectCertCategory(tab.dataset.category));
});

certDropdownBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    selectCertCategory(btn.dataset.category);
    certDropdown.classList.remove('open');
    certHamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

if (certHamburgerBtn && certDropdown) {
  certHamburgerBtn.addEventListener('click', () => {
    const open = certDropdown.classList.toggle('open');
    certHamburgerBtn.setAttribute('aria-expanded', String(open));
  });
}

/* The category filter only earns its space when there is something to filter.
   Drop any tab with no certificates behind it so nobody clicks through to a
   dead panel, and hide the row entirely when one category holds everything. */
const certCategories = new Set(certs.map(c => c.category));

[...certTabs, ...certDropdownBtns].forEach(btn => {
  if (btn.dataset.category !== 'All' && !certCategories.has(btn.dataset.category)) {
    btn.remove();
  }
});

if (certCategories.size < 2) {
  if (certTabsEl) certTabsEl.style.display = 'none';
  if (certHamburgerWrap) certHamburgerWrap.style.display = 'none';
}

renderCertGrid();

/* =============================================================
   NAVIGATION
   ============================================================= */
const navbar     = $('#navbar');
const hamburger  = $('#hamburger');
const navLinksEl = $('.nav-links');
const navLinks   = $$('.nav-links a[href^="#"]');

const syncNavbarScrollState = () => {
  if (!navbar || navbar.classList.contains('menu-open')) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', syncNavbarScrollState, { passive: true });
syncNavbarScrollState();

if (hamburger && navLinksEl && navbar) {

const closeMobileMenu = () => {
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  navLinksEl.classList.remove('mobile-open');
  navbar.classList.remove('menu-open');
  document.body.classList.remove('modal-open');
  syncNavbarScrollState();
};

hamburger.addEventListener('click', () => {
  if (navLinksEl.classList.contains('mobile-open')) { closeMobileMenu(); return; }
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  navLinksEl.classList.add('mobile-open');
  navbar.classList.remove('scrolled');
  navbar.classList.add('menu-open');
  document.body.classList.add('modal-open');
});

navLinksEl.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));

document.addEventListener('click', e => {
  if (navLinksEl.classList.contains('mobile-open') &&
      !navLinksEl.contains(e.target) &&
      !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
});

}

/* Active section indicator */
const navSections = $$('main section[id]');
const setActiveLink = () => {
  const y = window.scrollY;
  let current = '';
  navSections.forEach(sec => {
    if (y >= sec.offsetTop - 140) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

/* =============================================================
   SCROLL PROGRESS
   ============================================================= */
const progressBar = $('#scrollProgress');
if (progressBar) {
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? window.scrollY / max : 0;
    progressBar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

/* =============================================================
   BACK TO TOP
   ============================================================= */
const backToTopBtn = $('#backToTopBtn');
if (backToTopBtn) {
  const syncBackToTop = () => backToTopBtn.classList.toggle('visible', window.scrollY > 400);
  window.addEventListener('scroll', syncBackToTop, { passive: true });
  syncBackToTop();
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}

/* =============================================================
   SCROLL REVEAL
   ============================================================= */
const revealEls = $$('.reveal');
if (reduceMotion) {
  revealEls.forEach(el => el.classList.add('in'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
}

/* Timeline: stagger the cards, draw the spine, pop the dots behind it. */
$$('.timeline').forEach(tl => {
  const items = $$('.timeline-item', tl);
  items.forEach((item, i) => {
    const stagger = Math.min(i * 0.08, 0.4);
    if (!item.style.getPropertyValue('--rd')) {
      item.style.setProperty('--rd', `${stagger}s`);
    }
    // Dot lands just after the descending spine reaches it.
    const dot = $('.timeline-dot', item);
    if (dot) {
      const ratio = items.length > 1 ? i / (items.length - 1) : 0;
      dot.style.setProperty('--dot-delay', `${(0.15 + ratio * 0.8).toFixed(2)}s`);
    }
  });

  if (reduceMotion) {
    tl.classList.add('drawn');
    return;
  }
  new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('drawn');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.05 }).observe(tl);
});

/* =============================================================
   NAV — sliding active indicator
   ============================================================= */
if (navLinksEl && navLinks.length && !reduceMotion) {
  const indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  navLinksEl.appendChild(indicator);

  const moveIndicator = (target) => {
    if (!target || window.innerWidth <= 980) {
      indicator.classList.remove('on');
      return;
    }
    // Measure against the list so the offset survives nav padding changes.
    const listBox = navLinksEl.getBoundingClientRect();
    const linkBox = target.getBoundingClientRect();
    indicator.style.width = `${linkBox.width}px`;
    indicator.style.transform = `translateX(${linkBox.left - listBox.left}px)`;
    indicator.classList.add('on');
  };

  // The Contact CTA is styled as a button and carries its own glow on
  // hover, so the sliding underline skips it entirely.
  const indicatorLinks = navLinks.filter(l => !l.classList.contains('nav-cta'));

  const activeLink = () => indicatorLinks.find(l => l.classList.contains('active'));
  const syncIndicator = () => moveIndicator(activeLink());

  indicatorLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicator(link));
  });
  // Hovering the CTA sends the indicator back to the active section.
  navLinks.filter(l => l.classList.contains('nav-cta'))
    .forEach(cta => cta.addEventListener('mouseenter', syncIndicator));

  navLinksEl.addEventListener('mouseleave', syncIndicator);

  window.addEventListener('scroll', syncIndicator, { passive: true });
  window.addEventListener('resize', syncIndicator);
  // Web fonts change link widths after load — re-measure once settled.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncIndicator);
  syncIndicator();
}

/* =============================================================
   STAT COUNTERS
   ============================================================= */
const animateCounter = (el) => {
  const target = parseInt(el.dataset.target, 10);
  if (Number.isNaN(target)) return;
  if (reduceMotion) { el.textContent = String(target); return; }

  const duration = 1400;
  const start = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = String(Math.round(easeOut(t) * target));
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = String(target);
  };
  requestAnimationFrame(tick);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

/* The final numbers are written in the HTML so the stats read correctly
   before (or without) JavaScript. Keep each as the target, then reset to 0
   so it can count up when scrolled into view. */
$$('.stat-number').forEach(el => {
  el.dataset.target = el.textContent.trim();
  if (!reduceMotion) el.textContent = '0';
  statObserver.observe(el);
});

/* =============================================================
   HERO — NAME DECODE + ROLE TYPING
   ============================================================= */
const heroName = $('.hero-name');
if (heroName && !reduceMotion) {
  const finalText = heroName.dataset.scramble || heroName.textContent;
  // Latin only: CJK glyphs are double-width and would reflow the line.
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@';

  // Render each letter in its own fixed-width cell, measured from the real
  // glyph, so scrambling can never shift the layout.
  const cells = finalText.split('').map(ch => {
    const span = document.createElement('span');
    span.textContent = ch;
    if (ch === ' ') span.style.whiteSpace = 'pre';
    span.style.display = 'inline-block';
    span.style.textAlign = 'center';
    return span;
  });
  heroName.replaceChildren(...cells);

  const lockWidths = () => cells.forEach(span => {
    span.style.width = `${span.getBoundingClientRect().width}px`;
  });

  const run = () => {
    lockWidths();
    const settle = cells.map((_, i) => 120 + i * 55);
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      let done = true;
      cells.forEach((span, i) => {
        const ch = finalText[i];
        if (ch === ' ' || elapsed >= settle[i]) {
          if (span.textContent !== ch) span.textContent = ch;
          return;
        }
        done = false;
        span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      });
      if (!done) requestAnimationFrame(step);
      else cells.forEach((span, i) => { span.textContent = finalText[i]; });
    };
    requestAnimationFrame(step);
  };

  // Measure against the real display font, not the fallback.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  else run();
}

const typingEl = $('.hero-typing .typing-text');
if (typingEl) {
  const phrases = [
    'CYBERSECURITY STUDENT',
    'ASPIRING CYBERSECURITY ENGINEER',
    'INTERNATIONAL STUDENT',
    'DATA PRIVACY ENTHUSIAST',
    'WEB DEVELOPER',
    'PROBLEM SOLVER'
  ];

  if (reduceMotion) {
    typingEl.textContent = phrases[0];
  } else {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      typingEl.textContent = phrase.slice(0, charIndex);

      let delay = deleting ? 40 : 70;
      if (!deleting && charIndex === phrase.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 260;
      }
      setTimeout(type, delay);
    };
    setTimeout(type, 900);
  }
}

/* =============================================================
   MATRIX RAIN — full page, fixed behind all content
   ============================================================= */
const matrixCanvas = $('#matrix-canvas');
if (matrixCanvas && !reduceMotion) {
  const mctx = matrixCanvas.getContext('2d');
  const FONT = 14;
  const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
  let drops = [];
  let rafId = null;
  let lastFrame = 0;

  const resize = () => {
    // Canvas is position:fixed, so it only ever covers the viewport
    // no matter how long the page is.
    matrixCanvas.width  = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
    drops = new Array(Math.floor(matrixCanvas.width / FONT)).fill(1);
  };

  const draw = (now) => {
    rafId = requestAnimationFrame(draw);
    if (now - lastFrame < 50) return;   // ~20fps is plenty for rain
    lastFrame = now;

    mctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    mctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    mctx.font = FONT + 'px "JetBrains Mono", monospace';

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      mctx.fillStyle = Math.random() > 0.97 ? '#ffffff' : '#00ff41';
      mctx.fillText(char, i * FONT, drops[i] * FONT);
      if (drops[i] * FONT > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  };

  const startRain = () => { if (rafId === null) rafId = requestAnimationFrame(draw); };
  const stopRain  = () => { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } };

  resize();
  startRain();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  // Don't burn frames on a tab nobody is looking at.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopRain(); else startRain();
  });
}

/* =============================================================
   CUSTOM CURSOR — dot + click ping, desktop pointers only
   ============================================================= */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cursorDot = $('#custom-cursor');

if (cursorDot && finePointer && !reduceMotion && window.innerWidth > 1024) {
  document.body.classList.add('cursor-none');

  document.addEventListener('mousemove', e => {
    cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }, { passive: true });

  document.addEventListener('click', e => {
    const ping = document.createElement('div');
    ping.className = 'cursor-ping';
    ping.style.left = e.clientX + 'px';
    ping.style.top  = e.clientY + 'px';
    document.body.appendChild(ping);
    ping.addEventListener('animationend', () => ping.remove());
  });
}

/* =============================================================
   TERMINAL EASTER EGG
   Trigger: click the hero button, or type "hello" anywhere.
   ============================================================= */
(() => {
  const TRIGGER = 'hello';
  let buffer = '';
  let isOpen = false;

  const openBtn = $('#openTerminalBtn');
  if (openBtn) openBtn.addEventListener('click', showTerminal);

  document.addEventListener('keydown', e => {
    if (isOpen || Modal.isOpen()) return;
    const el = document.activeElement;
    if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
      buffer = '';
      return;
    }
    if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
      buffer += e.key.toLowerCase();
      if (!TRIGGER.startsWith(buffer)) buffer = e.key.toLowerCase() === 'h' ? 'h' : '';
      if (buffer === TRIGGER) { buffer = ''; showTerminal(); }
    } else {
      buffer = '';
    }
  });

  /* Projects, skills, and hackathons read from the same data as the modals,
     so the terminal stays current whenever those lists change. */
  const shortName = s => s.replace(/\s*(\(|—).*$/, '');
  const projectNames = projects.map(p => shortName(p.title));
  const pad = Math.max(...projectNames.map(n => n.length)) + 2;

  const COMMANDS = {
    help: [
      'open NAME   - open a project (try open aegis)',
      'resume      - preview my resume',
      'about       - learn about Carl Masters',
      'skills      - list technical skills',
      'projects    - list recent projects',
      'hackathons  - list hackathons entered',
      'location    - show current location',
      'clear       - clear the terminal',
      'exit        - close this terminal'
    ],
    about: [
      'Carl Masters: second-year Cybersecurity student at Temple University Japan.',
      'U.S. Marine Corps veteran and 2x 1st-place, 1x 2nd-place hackathon winner.',
      'Into cybersecurity and digital privacy, AI/ML, and Linux.'
    ],
    skills: Object.entries(skillData).map(([group, items]) => `${group}: ${Object.keys(items).join(', ')}`),
    projects: projects.map((p, i) => `${projectNames[i].padEnd(pad)}- ${p.term}`),
    hackathons: hackathons.map(h => h.name),
    location: ['Tokyo, Japan - Temple University Japan']
  };

  /* The About section is titled "Who Am I", so anyone who catches that and
     types the real command gets the real answer. Aliased rather than copied so
     the two can never drift, and kept out of `help` so it stays a find. */
  COMMANDS.whoami = COMMANDS.about;

  function showTerminal() {
    if (isOpen) return;
    isOpen = true;
    const lastFocused = document.activeElement;

    const overlay = document.createElement('div');
    overlay.className = 'term-overlay';

    const win = document.createElement('div');
    win.className = 'term-window';

    const chrome = document.createElement('div');
    chrome.className = 'term-chrome';
    const dots = document.createElement('span');
    dots.className = 'term-dots';
    dots.append(document.createElement('span'), document.createElement('span'), document.createElement('span'));
    const title = document.createElement('span');
    title.className = 'term-title';
    title.textContent = 'CARL MASTERS OS v1.0';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'term-close';
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close terminal');
    chrome.append(dots, title, closeBtn);

    const body = document.createElement('div');
    body.className = 'term-body';

    win.append(chrome, body);
    overlay.appendChild(win);
    document.body.appendChild(overlay);
    document.body.classList.add('modal-open');

    function closeTerminal() {
      if (!isOpen) return;
      isOpen = false;
      overlay.remove();
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', escListener);
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    }
    function escListener(e) { if (e.key === 'Escape') closeTerminal(); }

    closeBtn.addEventListener('click', closeTerminal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeTerminal(); });
    document.addEventListener('keydown', escListener);

    const scrollDown = () => { body.scrollTop = body.scrollHeight; };

    function printLine(text) {
      const line = document.createElement('span');
      line.className = 'term-line';
      line.textContent = text;
      body.appendChild(line);
      scrollDown();
      return line;
    }

    function typeLine(text, done) {
      if (!isOpen) return;
      if (reduceMotion) { printLine(text); done(); return; }
      const line = printLine('');
      let i = 0;
      const tick = () => {
        line.textContent = text.slice(0, i);
        if (i++ < text.length) setTimeout(tick, 16 + Math.random() * 20);
        else { line.textContent = text; setTimeout(done, 240); }
      };
      tick();
    }

    function showPrompt() {
      if (!isOpen) return;
      const lineEl = document.createElement('div');
      lineEl.className = 'term-input-line';

      const prompt = document.createElement('span');
      prompt.className = 'term-prompt';
      prompt.textContent = '>';

      const wrap = document.createElement('span');
      wrap.className = 'term-input-wrap';

      const input = document.createElement('input');
      input.className = 'term-input';
      input.type = 'text';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.maxLength = 64;
      input.setAttribute('aria-label', 'Terminal command');

      const caret = document.createElement('span');
      caret.className = 'term-cursor';

      const measure = document.createElement('span');
      measure.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit;';

      wrap.append(input, caret, measure);
      lineEl.append(prompt, wrap);
      body.appendChild(lineEl);

      const syncCaret = () => {
        measure.textContent = input.value;
        caret.style.left = measure.offsetWidth + 'px';
      };
      syncCaret();
      input.addEventListener('input', syncCaret);

      input.addEventListener('keydown', e => {
        if (e.key !== 'Enter') return;
        const value = input.value.trim();
        input.disabled = true;
        caret.remove();
        handleCommand(value);
      });

      setTimeout(() => input.focus(), 60);
      scrollDown();
    }

    function handleCommand(cmd) {
      const lc = cmd.toLowerCase();
      if (lc === 'resume' && $('.resume-details')) {
        closeTerminal();
        $('.resume-details').open = true;
        $('#resume').scrollIntoView();
        return;
      }
      if (lc.startsWith('open ') && $('#workbench')) {
        const query = lc.slice(5).trim();
        const project = $$('#projects .timeline-item').find(node =>
          node.id === query || $('h3',node).textContent.toLowerCase() === query);
        if (project) {
          closeTerminal();
          document.dispatchEvent(new CustomEvent('open-project', {detail: project.id}));
          return;
        }
      }
      if (lc === 'exit') { closeTerminal(); return; }
      if (lc === 'clear') { body.replaceChildren(); setTimeout(showPrompt, 100); return; }
      if (Array.isArray(COMMANDS[lc])) COMMANDS[lc].forEach(printLine);
      else if (lc.length) printLine('Unknown command: ' + cmd + '  (try "help")');
      setTimeout(showPrompt, 240);
    }

    const boot = [
      '> Welcome to Carl Masters OS.',
      '> Type "help" for available commands.'
    ];
    let idx = 0;
    const bootNext = () => {
      if (idx < boot.length) typeLine(boot[idx++], bootNext);
      else showPrompt();
    };
    bootNext();
  }
})();

/* =============================================================
   TOKYO CLOCK
   ============================================================= */
const tokyoEl = $('#tokyo-time');
if (tokyoEl) {
  const updateTokyoTime = () => {
    const time = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    tokyoEl.textContent = `${time} JST`;
  };
  updateTokyoTime();
  setInterval(updateTokyoTime, 1000);
}

/* =============================================================
   RESUME VIEWER (pdf.js)
   ============================================================= */
(() => {
  const canvas   = $('#resumeCanvas');
  const prevBtn  = $('#resumePrevBtn');
  const nextBtn  = $('#resumeNextBtn');
  const indicator = $('#resumePageIndicator');
  const loading  = $('#resumeLoading');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let pdfDoc = null;
  let currentPage = 1;
  let totalPages = 0;
  let rendering = false;

  const hideLoading = () => { if (loading) loading.style.display = 'none'; };

  let settled = false;
  function fail(message) {
    if (settled) return;
    settled = true;
    clearTimeout(watchdog);
    hideLoading();
    canvas.style.display = 'none';
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (indicator) {
      indicator.textContent = message;
      indicator.classList.add('error');
    }
  }

  // If the CDN worker is blocked, getDocument() can hang without ever
  // rejecting. Never leave the viewer spinning indefinitely.
  const watchdog = setTimeout(() => {
    fail('Resume preview timed out. Use the download button below.');
  }, 20000);

  if (typeof pdfjsLib === 'undefined') {
    fail('Resume preview unavailable. Use the download button below.');
    return;
  }

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  function updateUI() {
    if (!indicator) return;
    if (totalPages <= 1) {
      indicator.textContent = '';
      if (prevBtn) prevBtn.style.visibility = 'hidden';
      if (nextBtn) nextBtn.style.visibility = 'hidden';
      return;
    }
    indicator.textContent = `${currentPage} / ${totalPages}`;
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
  }

  function renderPage(num) {
    if (rendering || !pdfDoc || canvas.closest('details:not([open])')) return;
    rendering = true;

    pdfDoc.getPage(num).then(page => {
      const frame = canvas.parentElement;
      const width = frame.clientWidth || 820;
      const base = page.getViewport({ scale: 1 });
      // Render at device resolution so text stays crisp on retina displays.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (width / base.width) * dpr });

      canvas.width  = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = '100%';
      canvas.style.height = 'auto';

      return page.render({ canvasContext: ctx, viewport }).promise.then(() => {
        rendering = false;
        settled = true;
        clearTimeout(watchdog);
        hideLoading();
        updateUI();
      });
    }).catch(() => {
      rendering = false;
      fail('Could not render the resume. Use the download button below.');
    });
  }

  pdfjsLib.getDocument('carl_masters_resume.pdf').promise.then(pdf => {
    pdfDoc = pdf;
    totalPages = pdf.numPages;
    if (canvas.closest('details:not([open])')) clearTimeout(watchdog);
    renderPage(currentPage);
  }).catch(() => {
    fail('Could not load the resume. Use the download button below.');
  });

  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (currentPage > 1 && !rendering) renderPage(--currentPage);
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages && !rendering) renderPage(++currentPage);
  });

  canvas.closest('details')?.addEventListener('toggle', event => {
    if (event.target.open && pdfDoc) renderPage(currentPage);
  });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (pdfDoc) renderPage(currentPage); }, 200);
  });
})();

/* =============================================================
   CONTACT FORM
   ============================================================= */
const form = $('#contactForm');
const formStatus = $('#formStatus');

function setStatus(msg, type) {
  if (!formStatus) return;
  formStatus.textContent = msg;
  formStatus.className = `form-status ${type}`;
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setStatus('Please fill in your name, email, and message.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please enter a valid email address.', 'error');
      return;
    }

    const endpoint = form.getAttribute('action') || '';
    if (!endpoint || endpoint.includes('/yourFormId')) {
      setStatus('Form not configured yet.', 'error');
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
    setStatus('', '');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        setStatus('Message sent. I\'ll get back to you soon.', 'success');
        form.reset();
      } else {
        // Surface why it failed rather than showing a generic message.
        let detail = '';
        try {
          const data = await response.json();
          if (data && Array.isArray(data.errors)) detail = data.errors.map(x => x.message).join(' ');
        } catch { /* response body was not JSON */ }
        setStatus(detail || `Could not send message (error ${response.status}). Please try again.`, 'error');
        console.error('Contact form failed:', response.status, detail);
      }
    } catch (error) {
      setStatus('Network error. Please check your connection and try again.', 'error');
      console.error('Contact form network error:', error);
    } finally {
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;
    }
  });
}

// Keyboard and pointer navigation for the homepage and article reader.
function setupQuickFind(title, placeholder, catalogForPage) {
  const jump = $('#quickFind');
  function search() {
    const {sections, results} = catalogForPage();
    Modal.open({title,render(root) {
      const input = document.createElement('input');
      input.className = 'find';
      input.type = 'search';
      input.autofocus = true;
      input.placeholder = placeholder;
      input.setAttribute('aria-label',title);
      const matches = document.createElement('div');
      matches.className = 'matches';
      root.append(input,matches);
      let index = 0;
      const select = (n) => {
        const buttons = $$('button',matches);
        if (!buttons.length) return;
        index = (n+buttons.length)%buttons.length;
        buttons.forEach((b,i)=>b.classList.toggle('selected',i===index));
        buttons[index].scrollIntoView({block:'nearest',behavior:'instant'});
      };
      const update = () => {
        const q=input.value.trim().toLowerCase();
        const catalog = q ? [...sections,...results] : sections;
        const filtered = catalog.filter(r=>[r.title,r.label,r.keywords].join(' ').toLowerCase().includes(q));
        matches.replaceChildren(...filtered.map(r=>{
          const b=document.createElement('button');
          b.type='button';
          b.textContent=r.title;
          b.addEventListener('click',()=>{Modal.close(); r.action();});
          const label=document.createElement('small');
          label.textContent=r.label;
          b.append(label);
          return b;
        }));
        if (!filtered.length) matches.textContent='No matches. Try another term.';
        select(0);
      };
      input.oninput=update;
      input.onkeydown=e=>{
        if (e.key==='ArrowDown'||e.key==='ArrowUp') {
          e.preventDefault();
          select(index+(e.key==='ArrowDown'?1:-1));
        } else if (e.key==='Enter') { e.preventDefault(); $('.selected',matches)?.click(); }
      };
      update();
    }});
  }
  jump.onclick=search;
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape' && navLinksEl.classList.contains('mobile-open')) hamburger.click();
    if (!(e.metaKey||e.ctrlKey) || e.key.toLowerCase()!=='k' || $('.term-overlay')) return;
    e.preventDefault();
    if (navLinksEl.classList.contains('mobile-open')) hamburger.click();
    if (Modal.isOpen()) Modal.close();
    else search();
  });
}
