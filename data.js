// Edit your content here. Everything on the page is built from these lists.

window.PORTFOLIO = {
  education: [
    { name: 'Education', unit: 'degree', items: [
      { meta: 'Spring 2027', title: 'San José State University', sub: 'B.S. Computer Science', logo: 'sjsu' }
    ]},
    { name: 'Fellowships', unit: 'fellowship', items: [
      { meta: 'Mar 2026 – Present', title: 'Cornell Tech AI/ML Fellow', sub: 'Break Through Tech', logo: 'cornell' }
    ]},
    { name: 'Certifications', unit: 'certification', items: [
      { meta: '2026', title: 'Machine Learning Foundations', sub: 'Cornell University', logo: 'cornell' }
    ]}
  ],

  jobs: [
    { dates: 'Sept 2026 – Present', logo: 'kpmg', role: 'ML Engineer, AI Studio', org: 'KPMG · Break Through Tech AI Studio', line: 'Building a RAG-based LLM agent that turns arXiv research into business insights for KPMG consultants.' },
    { dates: 'Mar 2026 – Present', logo: 'btt', role: 'AI/ML Fellow', org: 'Cornell Tech · Break Through Tech', line: 'Selected from 4,300+ applicants for a year-long fellowship in applied ML.' },
    { dates: 'Sept 2026 – Present', logo: 'rcc', role: 'Technical Project Lead', org: 'AI Valley · Responsible Computing Club, SJSU', line: "Scope and deliver client-facing technical solutions; leading front-end and UI/UX for AI Valley's website." },
    { dates: 'Aug 2026 – Present', logo: 'sjsu', role: 'Lab Instructor, CS 46B', org: 'San José State University', line: 'Teach weekly 3-hour data structures labs for 30 students, guiding live debugging.' },
    { dates: 'June – Aug 2026', logo: 'sjsu', role: 'Teaching Assistant, CS 122', org: 'San José State University', line: 'Evaluated weekly Advanced Python assignments and turned learning gaps into course improvements.' }
  ],

  // Each project shows as a metallic "swatch" card. place = where it happened.
  projects: [
    {
      "title": "Research Intelligence Agent",
      "logos": ["kpmg", "btt"],
      "stats": [{ "n": ".854", "l": "MRR (from .761)" }, { "n": ".904", "l": "Recall@5" }],
      "place": "KPMG · AI Studio",
      "code": "01 · ML · Sept 2026",
      "desc": "A RAG-based LLM agent that translates arXiv research into business insights. Papers are embedded with Sentence Transformers into ChromaDB and evaluated on Recall@k and MRR, with scope aligned biweekly with a KPMG AI Architect.",
      "tech": ["Python", "RAG", "LangChain", "Groq", "Sentence Transformers", "ChromaDB", "pypdf"],
      "accent": "#00338D",
      "github": "https://github.com/Break-Through-Tech/KPMG-1G-ai-research-intelligence-agent-for-business-insight-translation",
      "photos": [
        { "src": "assets/projects/research-1.png", "caption": "Built with a team of four Break Through Tech fellows for KPMG." },
        { "src": "assets/projects/research-2.png", "caption": "The pipeline: prepare, embed, retrieve, translate." },
        { "src": "assets/projects/research-3.png", "caption": "50 papers, 6,379 chunks and 26 benchmark questions, held fixed across versions." },
        { "src": "assets/projects/research-4.png", "caption": "Hub correction, relevance filtering and per-paper chunk limits lifted Recall@5 from 84.6% to 90.4%." },
        { "src": "assets/projects/research-5.png", "caption": "What we learned, and where the project could go next." },
        { "src": "assets/projects/research-6.png", "caption": "Built with Nathanielle Onchengco, Amy Weston and Arsenii Chan. Thank you to Alexandra Ladyzhensky, Ari Krause and Abhinav Raghunathan." }
      ]
    },
    {
      "title": "Proxy",
      "logos": ["yc"],
      "stats": [{ "n": "Stripe", "l": "charge reversal" }, { "n": "iMsg", "l": "human approvals" }],
      "place": "Y Combinator Hackathon",
      "code": "02 · Hackathon · Oct 2026",
      "desc": "A safety net for AI shopping agents. When an agent buys something, Proxy reads the confirmation email and Stripe charge, compares them to what the user actually asked for, and flags anything that doesn’t match. The user gets an iMessage alert via Inkbox to approve or cancel, and mismatched charges are reversed before the refund window closes.",
      "tech": ["TypeScript", "MCP", "Stripe API", "Inkbox", "Vitest"],
      "accent": "#5650D0",
      "github": "https://github.com/karan6705/tripwire",
      "photos": [
        { "src": "assets/projects/proxy-1.png", "caption": "Built by a team of three at Y Combinator’s “Make Something Agents Want” hackathon." },
        { "src": "assets/projects/proxy-2.png", "caption": "The loop: log the request, check the receipts, ask the human, undo the mistake." },
        { "src": "assets/projects/proxy-3.png", "caption": "Proxy spots an ambiguous date and asks over iMessage before undoing anything." },
        { "src": "assets/projects/proxy-4.png", "caption": "$1,144 of $1,240 recovered in the demo, with simulated merchants and Stripe in test mode." },
        { "src": "assets/projects/proxy-5.png", "caption": "39 of 44 mistakes caught across 34 scripted scenarios, and what we learned from testing." },
        { "src": "assets/projects/proxy-6.png", "caption": "Built with Karan and Dhwanil." }
      ]
    },
    {
      "title": "Verdict",
      "logos": ["hackhayward"],
      "stats": [{ "n": "60s", "l": "per memo" }, { "n": "24h", "l": "to ship" }],
      "place": "HackHayward",
      "code": "03 · Hackathon · Mar 2026",
      "desc": "An AI platform that generates VC-style memos with market sizing in about 60 seconds. I came up with the concept, scoped the MVP, and built the design system and frontend. We shipped it as a team of two in 24 hours.",
      "tech": ["Next.js 15", "TypeScript", "Perplexity API", "Vercel"],
      "accent": "#1C7A69",
      "github": "https://github.com/skhadder/Validate-IQ",
      "photos": [
        { "src": "assets/projects/verdict-cover.png", "caption": "Built by a team of two at HackHayward 2026." },
        { "src": "assets/projects/verdict-1.png", "caption": "Verdict, built for builders. Venture-grade diligence in 60 seconds." },
        { "src": "assets/projects/verdict-2.png", "caption": "Every memo breaks down market size, competitors, risks and who'll pay, so founders can defend an idea in the room." },
        { "src": "assets/projects/verdict-3.png", "caption": "The workspace, where memos are created, saved and revisited." },
        { "src": "assets/projects/verdict-how.png", "caption": "The pipeline: describe the idea, research the market, score it, decide." },
        { "src": "assets/projects/verdict-team.png", "caption": "Built with Dhwanil Ranpura." }
      ]
    },
    {
      "title": "Preoperative Assessment Tool",
      "logos": ["northbay"],
      "stats": [{ "n": "800+", "l": "procedures / mo" }, { "n": "50+", "l": "protocols" }],
      "place": "NorthBay Health",
      "code": "04 · Healthcare · Jan 2026",
      "desc": "Automates pre-op orders across 50+ protocols for a hospital with 800+ monthly procedures. Weekly stakeholder feedback shaped the logic, standardizing clinical workflows hospital-wide.",
      "tech": ["JavaScript", "HTML", "Tailwind CSS"],
      "github": "https://github.com/skhadder/pre-anesthesia-testing"
    },
    {
      "title": "College Football Network",
      "logos": ["sjsu"],
      "stats": [{ "n": "0.981", "l": "ARI" }, { "n": "761", "l": "matchups" }],
      "place": "CS 176 · SJSU",
      "code": "05 · Network analysis · Dec 2026",
      "desc": "A 138-team, 761-matchup network built from API data and verified edge-for-edge against a second source. I implemented the Girvan-Newman loop, checked against NetworkX, recovering conferences at 0.981 ARI, and benchmarked 3 seasons against 50 random graphs each, finding small-world structure (σ = 3.96) with no hubs.",
      "tech": ["Python", "NetworkX", "scikit-learn", "REST API"],
      "accent": "#2F6B45",
      "github": "https://github.com/karan6705/college-football-network",
      "photos": [
        { "src": "assets/projects/football-1.png", "caption": "Final project for CS 176 at San José State, built by a team of three." },
        { "src": "assets/projects/football-2.png", "caption": "The pipeline: collect the games, connect the teams, split the network, score the groups." },
        { "src": "assets/projects/football-3.png", "caption": "The 2026 season before and after. Each color is a group found from the schedule; the two outlined teams are Notre Dame and UConn." },
        { "src": "assets/projects/football-4.png", "caption": "The match with real conferences rose from 0.778 in 2000 to 0.981 in 2026." },
        { "src": "assets/projects/football-5.png", "caption": "What three seasons of schedules say about college football." },
        { "src": "assets/projects/football-6.png", "caption": "Built with Nimran Kazi and Karan Raval." }
      ]
    },
    {
      "title": "Chore Assignment System",
      "stats": [{ "n": "95%", "l": "Less overhead" }, { "n": "200+", "l": "Residents" }],
      "place": "Resident Communities",
      "code": "06 · Product · Dec 2025",
      "desc": "Reduced scheduling overhead by 95% for 51 residents by owning end-to-end delivery, then scaled it to 200+ residents across multiple communities.",
      "tech": ["Next.js", "TypeScript", "Firebase", "Vercel"],
      "github": "https://github.com/skhadder/chores-app"
    }
  ],
  skills: [
    { name: 'Languages', unit: 'languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'HTML', 'CSS'] },
    { name: 'Frameworks', unit: 'frameworks', items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Tailwind CSS', 'Pandas', 'NumPy'] },
    { name: 'Developer Tools', unit: 'tools', items: ['Git', 'GitHub', 'Linux', 'MySQL', 'Firebase', 'Supabase', 'MongoDB', 'Vercel', 'VS Code', 'Cursor', 'Claude Code', 'Wireshark'] },
    { name: 'PM & Process', unit: 'practices', items: ['Agile/Scrum', 'Kanban', 'JIRA', 'SDLC', 'Roadmap planning', 'Stakeholder communication', 'System design (UML)'] }
  ]
};
