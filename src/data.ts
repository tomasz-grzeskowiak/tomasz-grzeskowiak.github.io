export const profile = {
  name: "Tomasz Grześkowiak",
  email: "tom.grzeskow@gmail.com",
  linkedin: "https://www.linkedin.com/in/tomasz-grzeskowiak",
  github: "https://github.com/tomasz-grzeskowiak",
  cv: "./Tomasz_Grzeskowiak_CV.pdf",
};
export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  color: string;
  icon: string;
  details: string;
  draft?: boolean;
  role?: string;
  privateCase?: boolean;
  wip?: string; // shown as a note on the project page while the project is still in progress
  note?: string; // what a visitor should know before opening the live link
  badge?: string;
  thumb?: string;
  areas?: string[];
  repo?: string;
  demo?: string;
  related?: { id: string; text: string };
};
export const projects: Project[] = [
  {
    id: "dk-power-watch",
    areas: ["data"],
    badge: "Live dashboard",
    thumb: "covers/dkpower.svg",
    title: "Danish Power Watch",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, analysis, design and code, with AI support in coding.",
    description: "When is Danish electricity cleanest and cheapest tomorrow? A daily forecast that says when to charge the car or run the dishwasher.",
    tags: ["Python", "pandas", "scikit-learn", "Jupyter", "GitHub Actions"],
    color: "blue",
    icon: "chart",
    repo: "https://github.com/tomasz-grzeskowiak/dk-power-watch",
    demo: "https://tomasz-grzeskowiak.github.io/dk-power-watch/",
    details:
      `Denmark runs largely on wind, so the same kilowatt-hour can be almost CO₂-free at one hour and several times dirtier a few hours later, and the price usually moves with it. A lot of household use is flexible (charging an electric car, the dishwasher, the washing machine), but nobody tells you when to run it. Danish Power Watch gives one plain answer every evening: the three hours in a row tomorrow that are cleanest and cheapest together, for West and East Denmark.

How it works: tomorrow’s prices are already set on the power exchange, but CO₂ is only measured afterwards, so I forecast it. A GitHub Action downloads Energinet’s open data every evening, retrains a gradient boosting model on Energinet’s wind and solar forecast, tomorrow’s price and older measurements, and publishes a static dashboard. On 2026 test data the forecast has less than half the error of the best naive guess, and the hours it picks give about 90 % of the CO₂ saving that perfect knowledge of the next day would.

The project also includes an analysis of 2019–2025: West Denmark’s power got about three quarters cleaner in four years.`,
  },
  {
    id: "dk-offshore-watch",
    areas: ["data"],
    badge: "Live website",
    thumb: "covers/offshore.svg",
    title: "DK Offshore Watch",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, analysis, design and code, with AI support in coding.",
    description: "At what wave height do the crew boats of Danish offshore wind farms stay in port? Measured from a year of public ship positions and wave data, and confirmed on another year.",
    tags: ["Python", "pandas", "DuckDB", "scikit-learn", "GitHub Actions"],
    color: "green",
    icon: "chart",
    repo: "https://github.com/tomasz-grzeskowiak/dk-offshore-watch",
    demo: "https://tomasz-grzeskowiak.github.io/dk-offshore-watch/",
    details: `Technicians reach offshore wind turbines on small, fast crew transfer vessels (CTVs), but only when the waves allow a safe step from the boat to the turbine. A turbine that waits for a repair produces nothing, so the wave limit decides how many workable days a farm gets, and with that how many boats and technicians it needs. Planners use about 1.5 m from the research literature. This project checks that limit against what the boats actually did, using only data anyone can download.

How it works: every AIS ship position the Danish Maritime Authority received in 2025 (about 240 GB of daily files) is filtered locally with DuckDB to the Horns Rev I–III farms in the North Sea, 13.9 million positions. A visit is a vessel inside a farm for at least 15 minutes, and its class comes from its length. Hourly wave heights come from Open-Meteo, and the Danish turbine register with EMODnet boundaries gives all 18 offshore farms. For each of the 365 days the share of crew boats that went out is compared with the waves, and an S-shaped curve with a calm-weather ceiling gives the limit.

The result: the share of boats out halves at a mean wave height of 1.46 m (95 % interval 1.41–1.50 m), so the 1.5 m from the literature holds in practice. It also holds in another year: on 306 days of 2024, which the curve had never seen, the share halved at 1.51 m (1.46–1.57 m). The North Sea farms are workable on about a third of the days in winter and three quarters from April to August. Only aggregated counts are published: no vessel identifiers or single tracks, and at least 3 vessels behind every published number, checked by a test. A sister project to Danish Power Watch.`,
  },
  {
    id: "sql-reliability-lab",
    areas: ["automation", "data"],
    badge: "Tested every night",
    thumb: "covers/sqllab.svg",
    title: "SQL Server Reliability Lab",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding.",
    description: "A SQL Server that is broken on purpose every night, recovered by a script and measured: how long was it down, and what was lost?",
    tags: ["SQL Server", "T-SQL", "Docker", "Python", "GitHub Actions", "Disaster recovery"],
    color: "blue",
    icon: "database",
    repo: "https://github.com/tomasz-grzeskowiak/sql-reliability-lab",
    demo: "https://tomasz-grzeskowiak.github.io/sql-reliability-lab/",
    details: `For three years at Atos I looked after SQL Server databases in production, on call around the clock. A backup job that reports success does not answer the question that counts in an emergency: will it restore, how fast, and what will be missing? This lab answers it every night, on a real SQL Server.

How it works: a small web shop runs in Docker and takes orders without a break. Then a drill breaks it: the server is killed, a table is deleted, a data page is damaged on disk, or the whole server disappears with its disks. A script recovers the shop with what an operator would have, and a fifth test restores the backups on a second server. GitHub Actions runs all five every night and publishes the result, also when a drill fails. Runbooks describe the same repairs step by step for a person, and say what the drills do not cover.

In the first run on GitHub, three of the four failures cost no orders at all. The lost server cost the 59 orders placed since the last log backup, which is the point: the time between log backups decides what such a loss costs. The database is small and the script reacts at once, so the method carries over to a real system, the seconds do not.`,
  },
  {
    id: "query-clinic",
    areas: ["software", "data"],
    badge: "Live website",
    thumb: "covers/queryclinic.svg",
    title: "Query Clinic",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding.",
    description: "Paste a T-SQL query and see what is wrong with it, why it matters and how to fix it. The query never leaves your browser.",
    tags: ["C#", ".NET", "WebAssembly", "T-SQL", "React", "TypeScript", "WebGPU"],
    color: "green",
    icon: "database",
    repo: "https://github.com/tomasz-grzeskowiak/query-clinic",
    demo: "https://tomasz-grzeskowiak.github.io/query-clinic/",
    related: { id: "sql-reliability-lab", text: "Also about SQL Server:" },
    details: `Many SQL problems follow a pattern: a DELETE without a WHERE, a NOT IN list with a NULL in it, a function around a filtered column that keeps an index from being searched. Query Clinic looks for 20 of them. You paste a T-SQL query, and it shows the place, the reason and what to do about it. Simple cases come with a ready-made fix.

How it works: the query is read by ScriptDom, Microsoft’s own T-SQL parser, and the rules walk the syntax tree it returns. Both are C#, compiled to WebAssembly, so everything runs in the browser and there is no server to send a query to. Where the answer depends on something the text does not show, such as an index or the number of rows, the page says so.

Do the fixes help? Ten of the 20 checks were measured on a real SQL Server with two million made-up orders. A calculation on a date column read 6,366 pages, and 179 after the fix. NOT IN found none of the 5,045 customers without an order. Two fixes gained nothing, and the page shows those as well.

AI has a small part, and that was measured. The plan was to let a language model in the browser rewrite queries. Two models were tried first, with a limit of 8 good rewrites out of 10 set in advance. Read one by one, only 3 and 2 were right. So tested rules find, explain and fix the problems, and the model is optional: it says in plain words what a query does. For a full rewrite the page writes a prompt for any AI chat, and then checks the query that comes back.`,
  },
  {
    id: "dinner-not-found",
    areas: ["software", "data"],
    badge: "Live website",
    thumb: "covers/dinner.svg",
    title: "404: Dinner not found",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding.",
    description: "Type what is in your fridge and see real recipes you can cook with it, or deal a wild card: one dish invented by AI and checked by a program. In English and Polish.",
    tags: ["React", "TypeScript", "Python", "Chrome built-in AI", "Vitest", "GitHub Actions"],
    color: "sand",
    icon: "utensils",
    repo: "https://github.com/tomasz-grzeskowiak/dinner-not-found",
    demo: "https://tomasz-grzeskowiak.github.io/dinner-not-found/",
    related: { id: "rebite", text: "When cooking is not the plan:" },
    details: `Recipe sites start with a dish and send you to the shop. This page starts with the fridge. You type a list or a whole sentence, in English or Polish, and it searches 4,078 real recipes for what you can cook now, or after buying one or two things.

How it works: scripts download the recipes from two open collections, clean the wiki markup and give every ingredient one name, so “scallions” and “spring onions” are the same thing. The page loads that index and does the rest in the browser, so there is no server and what you type is not sent anywhere. It can bring back your last list on the next visit, from your own browser. It looks like the index at the back of a cookbook, with what you still need where the page number would be.

When nothing matches, the cookbook turns into a browser error with a “Reload fridge” button. The joke is on top, the advice is real: the page looks for what you could add and says how many dishes that would open.

Below the real recipes you can deal a wild card: one dish invented by AI, kept apart from the book and stamped “Nobody cooked this”. Everybody can open the 45 saved cards, each of them read before it was published. Desktop Chrome with its built-in model can also invent a new one for exactly your fridge, on your own computer.`,
  },
  {
    id: "so-whats-the-plan",
    areas: ["data", "software"],
    badge: "Work in progress",
    wip: "The site works and can be tried, but the project is not finished. It covers only Aarhus for now, and it does not know about concerts and other events yet.",
    thumb: "covers/plan.webp",
    title: "So, What’s the Plan?",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding.",
    description: "A free evening in Aarhus and somebody to spend it with. The site plans two to four stops that are open and a short walk apart, on a map lit by the real sun.",
    tags: ["TypeScript", "Canvas", "OpenStreetMap", "Local LLM", "Vite", "GitHub Actions"],
    color: "purple",
    icon: "route",
    repo: "https://github.com/tomasz-grzeskowiak/so-whats-the-plan",
    demo: "https://tomasz-grzeskowiak.github.io/so-whats-the-plan/#2027-06-17/17-22/date/medium",
    related: { id: "dinner-not-found", text: "Staying in instead?" },
    details: `You have a free evening and somebody to spend it with. What do you do, in which order, and will it be open? You choose the company, the day, the hours and the budget, and the page answers with a plan: what to see, where to eat and where to have a drink, with the walks in between.

The map is drawn from open data, and its light follows the sun. Move the slider and the evening passes: the streets turn gold, the shadows grow and the city goes dark. In December that happens before dinner.

Any stop can be swapped, and the times and the route follow. A plan can be shared as a link, which holds the whole plan, so there is no account and no server. The map and the planner need nothing more after the page has loaded, and nothing you choose is sent anywhere.`,
  },
  {
    id: "brickops",
    areas: ["data", "automation", "docs"],
    badge: "Live case study",
    thumb: "covers/brickops.svg",
    title: "BrickOps",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, analysis, design and code, with AI support in coding.",
    description: "A project support kit for a manufacturing project: Excel, Power BI, governance and an interactive case study, all built on one dataset.",
    tags: ["Excel", "Power BI", "DAX", "Power Query", "Python", "React", "TypeScript", "Power Platform"],
    color: "purple",
    icon: "chart",
    repo: "https://github.com/tomasz-grzeskowiak/brickops",
    demo: "https://tomasz-grzeskowiak.github.io/brickops/",
    related: { id: "brickops-handbook", text: "The documentation has its own case study:" },
    details:
      `BrickOps follows one fictional strategic project from operating data to a steering committee decision. A moulding hall grew from 32 to 44 injection moulding machines, and the conveyor to sorting became the bottleneck: machines stop for 12.6% of their run time. Project PRJ-001 replaces the conveyor loop, which raises throughput by 14.5% for an expected €620k a year, a 3.0-year payback and an NPV of €2.3M.

Around that case sits the toolkit a project assistant uses every week: a 20-sheet Excel workbook, a five-page Power BI report, a weekly status report and template, stage gates, RACI and process maps, SharePoint and Power Platform designs, an AI-assisted admin workflow with a person in the loop, and a steering committee deck. Every file comes from one synthetic dataset and one calculation module, so a number means the same thing everywhere. All companies, people and figures are fictional.`,
  },
  {
    id: "brickops-handbook",
    areas: ["docs", "automation", "data"],
    badge: "Live documentation",
    thumb: "covers/handbook.svg",
    title: "BrickOps Handbook",
    category: "Personal project · 2026 · Individual",
    role: "Author: structure, guides and code, with AI support in coding.",
    description: "The documentation of the BrickOps project: guides for three readers, and a reference generated from the Power BI model.",
    tags: ["MkDocs", "Markdown", "Python", "Power BI", "Mermaid", "GitHub Actions"],
    color: "blue",
    icon: "book",
    repo: "https://github.com/tomasz-grzeskowiak/brickops/tree/main/handbook",
    demo: "https://tomasz-grzeskowiak.github.io/brickops/docs/",
    related: { id: "brickops", text: "This is the documentation of" },
    details:
      `BrickOps is my project support kit for manufacturing: an Excel workbook, a Power BI report, governance rules and Power Platform designs. The handbook documents it for three readers. Project teams learn what to do each week, the project management office learns how to run and change the rules, and developers see how every file is built.

The site has 39 pages of three kinds. 17 are written for the handbook. Another 12 are Markdown files that already live in the repository and are converted during the build, so there is no second copy to maintain. The last 10 are generated from the Power BI project: every DAX measure with its formula, what it is built from, what uses it and which report pages show it.

It is a public example of the kind of documentation I write at work, where the sites themselves are internal. All companies, people and figures are fictional.`,
  },
  {
    id: "rebite",
    areas: ["software"],
    badge: "Mobile web app",
    thumb: "covers/rebite.svg",
    title: "ReBite",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding and artwork.",
    description: "A food diary for takeaway orders: what you ordered, whether you’d order it again and what to change next time. Installs on any phone.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Tailwind CSS", "Vitest"],
    color: "sand",
    icon: "utensils",
    repo: "https://github.com/tomasz-grzeskowiak/rebite",
    demo: "https://rebite-woad.vercel.app/?demo",
    details:
      `Order takeaway from Wolt or Just Eat often enough and you forget which dish was great and which one you swore never to order again. ReBite remembers for you: log a meal in a few seconds with a star rating, one of three verdicts (ANOTHER!, Maybe, Never again) and a note for next time. Type a dish you’ve had before and your last rating and note come straight back.

It is a progressive web app in React and TypeScript on Supabase: Postgres with Row Level Security, sign-in with an email link or code instead of a password, and private photo storage. It installs on Android and iPhone, opens instantly from a copy of the diary kept on the phone, and on Android a restaurant can be shared from the delivery app straight into a new entry. The live link opens a demo with sample meals, with no account and nothing sent to a server; anyone who wants a private diary can sign in with an email address. The code is open source under the MIT license.`,
  },
  {
    id: "slava",
    areas: ["games", "software"],
    badge: "Play in the browser",
    thumb: "covers/slava.webp",
    title: "SLAVA: milk and honey",
    category: "Personal project · 2026 · Individual",
    role: "Author: game design and development, with AI support in coding and artwork.",
    description: "A real-time strategy game from a Slavic fairy tale, where cows pay for the army. A campaign of eight missions, in English and Polish.",
    tags: ["Godot 4", "GDScript", "Shaders", "Python", "JavaScript", "Multiplayer"],
    color: "sand",
    icon: "dice",
    note: "Made for a computer with a mouse and a keyboard. The page downloads 53 MB before the game starts; there is nothing to install.",
    repo: "https://github.com/tomasz-grzeskowiak/slava",
    demo: "https://tomasz-grzeskowiak.github.io/slava/",
    details:
      "Your cows graze, walk home and give milk. Milk pays for houses and people, bees make honey, and honey turns a woodcutter into an axeman or a carpenter. Everybody has a name, a face and a job, and whoever falls does not come back. Then bandits come for the cows. The campaign, The Valley of Seven Meadows, has eight missions told by painted heroes: bring home stolen cows, survive a night of raids, lead a cart of amber through the marshes, guard bonfires on a midsummer night. After a victory three people go on to the next village, and one decision in the middle changes the last three missions. Scenarios, skirmishes against computer villages and a network game for up to four people use the same rules.\n\nI am the author of the game: the idea, the rules, the art direction and the development are mine, with AI support in coding and in making the artwork. It is strongly inspired by Polanie and Polanie II, two Polish strategy games in which milk pays for the army; the code, the maps and the pictures are its own.\n\nSLAVA is a prototype, version 0.17.0, made in Godot 4. The same game runs on the computer and in the browser; only the network game needs the computer version. The code is public, together with a list of what is still missing.",
  },
  {
    id: "witch-and-whiskers",
    areas: ["games", "software"],
    badge: "Play in the browser",
    thumb: "covers/witch-and-whiskers.webp",
    title: "Witch & Whiskers",
    category: "Personal project · 2026 · Individual",
    role: "Author: story, game design and code, with AI support in coding and artwork.",
    description: "A cosy turn-based roguelike in pixel art: a little witch and her cat chase a chaos creature through a cellar that changes every time. In English and Polish.",
    tags: ["JavaScript", "HTML Canvas", "Web Audio", "Python", "Pillow", "Playwright", "GitHub Actions"],
    color: "purple",
    icon: "paw",
    repo: "https://github.com/tomasz-grzeskowiak/witch-and-whiskers",
    demo: "https://tomasz-grzeskowiak.github.io/witch-and-whiskers/",
    details:
      `The Little Witch, a witch in training, and her black cat Whiskers chase Grimble, a small chaos creature who stole the Family Grimoire, down into the magical cellar under the family kitchen. Every attempt builds nine floors from 22 themed rooms, with household monsters, seven bosses who talk back, a very vain mirror who guards the stairs, and nine strangers on the way down. When she falls, Whiskers spends one of his nine lives to bring her home, and she tries again a little stronger. A little lost mutt called Daffy wants his bone back, then moves into the kitchen and now and then runs down to help. Four endings decide where Grimble ends up: at the family table, back in his jar, as Keeper of the Cellar, or, in the secret one, given one of the cat's lives. A Daily Cellar gives everybody the same cellar each day, and the whole game switches between English and Polish.

The game is plain JavaScript with no framework and no runtime dependencies, built into one HTML file of about 900 KB that also works offline. The rules live apart from the drawing and run in Node too, so a bot can play many attempts in seconds to check the balance, and a test builds 400 seeded routes to prove every floor can be finished. I designed the whole game, from the story and characters to the rules and the balance targets, and developed it with AI support in coding: I specified every feature, play-tested and reviewed every change, and set up the checks that keep it working. Most sprites start as AI-generated art that a Python pipeline turns into 32 px pixel art; Grimble, Professor Patchwork and the classic monsters are drawn in code. The game is for Elżbietka, my niece and goddaughter: the real little witch.`,
  },
  {
    id: "bestiary",
    areas: ["software"],
    badge: "Live demo",
    thumb: "covers/bestiary.svg",
    title: "Bestiary for D&D 5e",
    category: "Personal project · 2026 · Individual",
    role: "Author: concept, design and code, with AI support in coding.",
    description: "A searchable reference of all 334 SRD monsters, classic stat blocks and an encounter builder.",
    tags: ["React", "TypeScript", "Vite", "Vitest", "GitHub Actions"],
    color: "sand",
    icon: "dice",
    repo: "https://github.com/tomasz-grzeskowiak/dnd-bestiary",
    demo: "https://tomasz-grzeskowiak.github.io/dnd-bestiary/",
    details:
      "A React and TypeScript reference of the 334 monsters in the D&D 5th edition System Reference Document. A build script downloads them from the D&D 5e API once and normalises them into one typed, static file, so search, filters by type, size and challenge rating, and sorting run instantly in the browser. Every monster gets a stat block in the classic printed layout, and an encounter builder rates a fight against the party using the Dungeon Master’s Guide rules. Filters and encounters live in the URL, so any view can be shared as a link. Each stat block also lists the six monsters with the closest combat numbers, found with k-nearest neighbours in the browser. 98 tests with Vitest and React Testing Library; GitHub Actions lints, tests, builds and deploys it to GitHub Pages.",
  },
  {
    id: "plantify",
    areas: ["data", "software"],
    badge: "Machine learning",
    thumb: "covers/plantify.svg",
    title: "Plantify",
    category: "Study Project · 2026 · Group project",
    description: "Intelligent plant monitoring and watering with IoT and machine learning.",
    tags: [".NET", "Arduino", "MQTT", "gRPC", "PostgreSQL", "Machine Learning"],
    color: "green",
    icon: "plant",
    repo: "https://github.com/tomasz-grzeskowiak/plantify",
    details:
      "Plantify is a smart pot that looks after a plant. Sensors measure temperature, air humidity, soil moisture, light and the water left in the tank; a web dashboard shows the plant’s condition next to its optimal values; and once a day a machine-learning model predicts how long the pump should run, so the plant gets the water it needs and no more.\n\nBehind the pot are a C firmware, a .NET business tier, a data tier with PostgreSQL and a Python service with two models: one for watering and one that suggests plants for the same conditions. My part was the database design and the IoT side: the sensor messages, the MQTT communication and the watering commands.\n\nWe built the hardware too, from the 3D-printed casing to the pump, and the pictures below show it at work. Historical charts were only partly finished; alerts, misting and manual watering stayed on the list for later.",
  },
  {
    id: "self-service",
    areas: ["automation", "software"],
    thumb: "covers/selfservice.svg",
    badge: "Internship",
    title: "Enterprise Self-Service Platform",
    category: "Professional · Group project",
    role: "Primary developer in a two-person team.",
    privateCase: true,
    description: "Self-service access management and enterprise automation.",
    tags: ["React", "TypeScript", "Power Platform", "Dataverse"],
    color: "purple",
    icon: "workflow",
    details:
      "An internal platform where employees request and receive access to business solutions themselves, and administrators run onboarding and offboarding from one place. A React and TypeScript code app runs on the Power Platform, backed by Dataverse and automation flows that grant and remove access, share apps and connections, and send notifications. I was the primary developer, building onboarding, access management and the on- and offboarding tools in a two-person team. Internal implementation details are not published.",
  },
  {
    id: "analytics",
    badge: "Power BI",
    areas: ["data"],
    thumb: "covers/analytics.svg",
    title: "Wind Energy Analytics",
    category: "Recruitment case study",
    privateCase: true,
    description: "Operational reporting and equipment insights.",
    tags: ["Power BI", "Data Modeling"],
    color: "blue",
    icon: "chart",
    details:
      "A recruitment case: build a mock-up of a reporting and monitoring application for wind turbines from example data. Before opening Power BI I wrote down who would read it. A manager wants the state of a project in a minute, an engineer wants to follow one turbine, an analyst wants to compare projects.\n\nI designed six report pages around those readers, from a one-screen executive overview, through project performance, trends and the life of a single turbine, down to equipment failures and motion sensor readings. All pages share the same navigation, KPI cards and slicers, so nobody has to learn the report twice.\n\nI also presented how the prototype could grow into a full system with data collection, monitoring and alerts. That part was a proposal and was not built. The case data and the company’s details are not shown here.",
  },
  {
    id: "self-service-docs",
    areas: ["docs"],
    thumb: "covers/docs.svg",
    title: "Enterprise Platform Documentation",
    category: "Professional · Individual",
    role: "Sole author of the documentation.",
    privateCase: true,
    description: "User, back-office and technical guides.",
    tags: ["MkDocs", "Markdown"],
    color: "blue",
    icon: "book",
    details:
      "People should be able to find an answer on their own. I wrote the documentation site for the self-service platform with three guides: one for end users with step-by-step instructions, one for administrators who configure the system, and one for developers, covering architecture, security and the code app.\n\nThe guides are organised around what each reader wants to get done, not around how the system is built inside. They are written in Markdown, kept in Git, reviewed like code, and published automatically after every change.\n\nThis is internal documentation, so there are no screenshots here. The BrickOps Handbook, one of my own projects, shows the same way of working in public.",
  },
  {
    id: "eq-docs",
    areas: ["docs", "automation", "data"],
    thumb: "covers/eqdocs.svg",
    badge: "Automated",
    title: "Automated Technical Documentation",
    category: "Professional · Group project",
    role: "Group project.",
    privateCase: true,
    description: "Metadata-driven documentation and automated publishing.",
    tags: ["C#", ".NET", "MkDocs", "Dataverse", "CI/CD"],
    color: "blue",
    icon: "book",
    details:
      "Technical references go out of date the moment somebody changes the system. In this team project the reference writes itself: C# generators read the platform’s metadata and turn it into pages about its tables, a diagram of how they relate and a catalogue of the automation flows. A new flow gets its own page without anyone remembering to write it.\n\nGenerated pages explain what exists. Why it exists and how to use it still needs a person, so hand-written guides live on the same site, next to the generated reference. Generation, build and publishing run in one CI/CD pipeline.\n\nThe description stays at the level of the approach: internal schemas, names and screenshots are not published.",
  },
  {
    id: "design",
    areas: ["docs"],
    thumb: "covers/design.svg",
    title: "Enterprise Design Guidelines",
    category: "Professional · Individual",
    role: "Sole author of the team guidelines.",
    privateCase: true,
    description: "A consistent visual language for digital solutions.",
    tags: ["Storybook", "Design Systems"],
    color: "purple",
    icon: "layers",
    details:
      "Apps built by different people in one team, now also with AI assistants, easily end up looking like different products. I wrote the team’s practical design guidelines, based on the company’s existing design system, so that everyday decisions are made once.\n\nThe same rules exist in two forms: a readable guide for people, and a structured reference that coding assistants can follow when they generate an interface. Both are published on one page together with the official links, downloads and contacts, and that page reads the source files directly, so nothing has to be maintained twice.\n\nThe guidelines adapt existing standards; the brand system itself is not my work, and no brand materials are shown here.",
  },
  {
    id: "ml-coursework",
    areas: ["data"],
    thumb: "covers/ml.svg",
    badge: "Code on GitHub",
    title: "Machine Learning Notebooks",
    category: "Study project · 2026 · Pair project",
    role: "Done in cooperation with my classmate Mario Iliescu.",
    description: "Car prices, poisonous mushrooms, exoplanets and an election: six questions answered with machine learning in Python.",
    tags: ["Python", "scikit-learn", "pandas", "TensorFlow", "Jupyter"],
    color: "blue",
    icon: "science",
    repo: "https://github.com/tomasz-grzeskowiak/VIA-MAL1-Machine-Learning",
    details:
      "Six questions, six datasets, one notebook each. What does a used electric car cost? Can a politician’s answers reveal their party? Is this mushroom safe to eat? Is a signal from the Kepler telescope really a planet? Did the reviewer like the film? And what structure hides in an election when nobody tells the model the parties?\n\nTogether the notebooks cover a whole first course in machine learning at VIA University College: regression, classification, model evaluation, a first neural network and unsupervised learning. Each one goes from raw data to a model, explains the choices in plain words and ends with a conclusion and its limits.\n\nSome results: a Random Forest names a candidate’s party correctly for 89% of the candidates it has not seen. The mushroom model catches 99% of the poisonous ones. A small neural network reads film reviews with 85% accuracy. And the first attempt at car prices, linear regression written by hand in NumPy, failed completely, which showed better than any textbook why features have to be scaled.\n\nThe notebooks keep their outputs, so every chart and number can be read on GitHub without running anything.",
  },
  {
    id: "viacalendar",
    areas: ["software"],
    role: "Scrum Master and developer.",
    thumb: "covers/viacalendar.svg",
    badge: "Distributed system",
    title: "VIA Calendar",
    category: "Study Project · 2025 · Group project",
    description: "A privacy-focused distributed calendar.",
    tags: ["Blazor", ".NET", "Java", "gRPC", "PostgreSQL"],
    color: "purple",
    icon: "calendar",
    details:
      "A shared calendar where people keep control of their own data, built as a distributed system in two languages. The browser runs a Blazor WebAssembly client, a C# Web API holds the business rules, a Java Spring Boot server owns the data in PostgreSQL, and each part talks to the next only through a defined contract: REST from the browser, gRPC between the servers.\n\nA user signs in, creates an event with a name, a tag and a start and end time, and sees it in a day, week, month or agenda view. Behind one click the request passes through both servers into the database and back; the trace below shows every step.\n\nI was the Scrum Master and one of the developers. Creating, editing and deleting events works through all the tiers. Groups, friends and notifications were planned, but we did not finish them in the semester.",
  },
  {
    id: "sep2",
    areas: ["software", "data"],
    role: "Scrum Master and developer.",
    thumb: "covers/sep2.svg",
    badge: "Client–server",
    title: "VIA Hotel",
    category: "Study Project · 2025 · Group project",
    description: "Client–server hotel reservation system.",
    tags: ["Java", "PostgreSQL", "MVVM", "JUnit"],
    color: "blue",
    icon: "hotel",
    details:
      "A hotel system for both sides of the reception desk. Guests choose a room, see the price before they reserve, and book a table in the restaurant. Employees look up customers and manage their bookings. Managers also add staff and change the prices. Each role gets its own menu, in a dark or light theme.\n\nIt is a client–server application: many JavaFX clients connect to one Java server over sockets, and the server owns the PostgreSQL database. When one person changes something, everyone else’s screen updates on its own, and a lock on the shared data keeps simultaneous requests from getting in each other’s way.\n\nI was the Scrum Master and one of the developers in a team of five. We delivered it in sprints, from 21 user stories to a tested system in which every tested use case worked as intended.",
  },
  {
    id: "sep1",
    areas: ["software"],
    role: "Scrum Master and developer.",
    thumb: "covers/sep1.svg",
    title: "VIA Pets",
    category: "Study Project · 2024 · Group project",
    description: "Pet shop and kennel management system.",
    tags: ["Java", "JavaFX", "XML", "JavaScript"],
    color: "sand",
    icon: "paw",
    details:
      "Our first semester project: software for a shop that sells pets and also runs a kennel. Staff use a desktop app to keep records of animals and customers, register sales with a discount, and book kennel stays by date, with the number of free places worked out for every day.\n\nThe shop also needed a website. A pet that staff publish in the app appears in the online catalogue, sorted by type of animal; the kennel page shows how many places are free on a chosen day. The two sides meet in an XML file, so the site needs no server of its own.\n\nFive first-semester students built it with Java, JavaFX and plain HTML, CSS and JavaScript. It works well on a small scale, and our own report names the next step: a real database. We took it in the next semester, in VIA Hotel.",
  },
];
// "My story" on the About page, one entry per chapter. The presentation animates them; the text version
// (the default on phones, or "Read as text") lists them. `projects` are ids whose covers the text version shows.
export type StoryChapter = { kicker: string; title: string; text: string; projects?: string[] };
export const story: StoryChapter[] = [
  { kicker: "A personal introduction", title: "Hi, I’m Tomasz.", text: "Data, AI and enterprise automation, with a science background, enterprise IT experience and software engineering studies behind it." },
  { kicker: "Chapter 1 · 2011–2020", title: "From science to people", text: "A BEng in Biotechnology, then massage therapy, a BSc and an MSc in Physiotherapy: complex systems first, then the human side of problems." },
  { kicker: "Chapter 2 · 2019–2022", title: "SQL Server DBA at Atos", text: "Around 500 SQL Server instances, databases over 12 TB and 24/7 on-call for production systems: Always On, migrations, backup and recovery, performance, SSIS and SSRS." },
  { kicker: "Chapter 3 · 2024", title: "Back to university, in Denmark", text: "BEng Software Engineering at VIA University College in Horsens (2024–2028, expected), specialising in Machine Learning and AI Engineering." },
  { kicker: "Chapter 4 · 2024–2026", title: "Every semester, a bigger system", text: "From VIA Pets in Java to the client/server VIA Hotel and the distributed VIA Calendar in C# and Java with gRPC, then Plantify: a smart pot with sensors, MQTT, .NET and machine learning. Scrum Master in three of these team projects.", projects: ["sep1", "sep2", "viacalendar", "plantify"] },
  { kicker: "Chapter 5 · 2026", title: "From university to industry", text: "A Power BI recruitment case led to my internship as a Digitalization Developer at Omterra (formerly Siemens Gamesa · Siemens Energy): self-service onboarding, access management and offboarding, with documentation and design guidelines for people and for AI tools.", projects: ["analytics", "self-service", "self-service-docs", "design"] },
  { kicker: "Chapter 6 · 2026", title: "Built in my own time", text: "In my own time I build what I am curious about: energy data and forecasts, a project kit for manufacturing, a food diary app, a D&D bestiary and two games.", projects: ["dk-power-watch", "dk-offshore-watch", "brickops", "rebite", "bestiary", "witch-and-whiskers"] },
  { kicker: "Now · What’s next", title: "Let’s build something.", text: "I value structured work, practical problem-solving, reliability and constructive teamwork. See my projects, download my CV or write to me." },
];

export const studies: Record<
  string,
  {
    challenge: string;
    solution: string;
    contribution: string;
    architecture: string[];
    learning: string;
    outcome: string;
  }
> = {
  "ml-coursework": {
    challenge: "Learn the core machine-learning methods by applying each one to a real dataset and judging the results honestly.",
    solution:
      "Six Jupyter notebooks, one question each. Simple methods come first, then stronger ones are compared with them on the same data: from a hand-written normal equation to Elastic Net, from one decision tree to a forest of a hundred, from logistic regression to an SVM and a neural network.",
    contribution:
      "Solved together with my classmate Mario Iliescu, from data preparation and modelling to evaluation and conclusions. I published the notebooks on GitHub with an overview of the results.",
    architecture: ["Raw data", "Cleaning and features", "Train, validation, test", "Models", "Metrics and conclusions"],
    learning: "The right metric depends on the cost of a mistake: calling a poisonous mushroom edible is far worse than throwing away a good one, so recall mattered more than accuracy. And the work before the model, cleaning, scaling and dropping overlapping columns, often decides more than the choice of model.",
    outcome:
      "Test results: 89% for the party of a candidate (Random Forest), 99% of poisonous mushrooms caught, 83% for exoplanets, 85% for film reviews, 91% for cheap or expensive cars. Without any labels, k-means found five groups of candidates.",
  },
  plantify: {
    challenge:
      "Plant owners need a reliable way to monitor growing conditions and decide when watering is needed.",
    solution:
      "A smart pot integrates environmental sensors, a web dashboard and machine-learning services for plant care.",
    contribution:
      "Database design and IoT implementation, including sensor data and MQTT integration. Built with a multidisciplinary student team.",
    architecture: [
      "Smart pot / Arduino",
      "MQTT broker",
      ".NET business services",
      "gRPC data services",
      "PostgreSQL",
    ],
    learning:
      "Integrating embedded devices and distributed software requires explicit message contracts and careful handling of connectivity.",
    outcome:
      "Core monitoring and watering functionality demonstrated; some planned features remained incomplete.",
  },
  "self-service": {
    challenge:
      "Manual access requests and administrative tasks can create repetitive work and inconsistent experiences.",
    solution:
      "A configurable self-service interface and administrative back office supported by workflow automation.",
    contribution:
      "Primary developer: onboarding, access management and the on- and offboarding tools, across the app, integrations and automation.",
    architecture: ["User interface", "Application services", "Workflow automation", "Managed data platform"],
    learning: "Governance, permissions and human review are as important as automation itself.",
    outcome: "Internal development project; no adoption or savings metrics are disclosed.",
  },
  sep1: {
    challenge: "A pet shop and kennel need structured animal, customer, sale and booking records.",
    solution: "A Java desktop application with file persistence and a customer-facing website linked by XML.",
    contribution:
      "Scrum Master and developer: kept the team focused and on schedule by planning and distributing tasks and tracking deadlines, while developing the system.",
    architecture: ["JavaFX interface", "Java domain model", "File persistence / XML", "Public website"],
    learning:
      "Object-oriented modelling, requirements analysis and separating business logic from presentation.",
    outcome: "The team delivered a functional desktop application and website.",
  },
  sep2: {
    challenge: "Hotel reservations, dining bookings and customer records need coordinated management.",
    solution: "A Java client/server system with a normalized relational database and MVVM client design.",
    contribution:
      "Scrum Master and developer: ran the sprints and rebalanced sprint tasks when a teammate was overloaded, keeping the team on track to deliver.",
    architecture: ["Java client / MVVM", "Java server", "PostgreSQL"],
    learning: "Concurrency, design patterns and systematic database design.",
    outcome: "The report describes manual and automated testing of the delivered system.",
  },
  viacalendar: {
    challenge:
      "Personal and shared scheduling should be easy to use while giving users control over their information.",
    solution: "A heterogeneous distributed calendar combining C# and Java services.",
    contribution:
      "Scrum Master and developer: coordinated the sprints and brought the team back to the priorities when we drifted. In the code, among other things, the Java server’s request routing: the single gRPC entry point and the map that finds the right handler.",
    architecture: ["Blazor WebAssembly", "REST / .NET Web API", "gRPC / Spring Boot", "PostgreSQL"],
    learning: "Interoperability, typed contracts and layered architecture.",
    outcome:
      "Core event management and inter-service communication worked; some planned capabilities remained incomplete.",
  },
  "self-service-docs": {
    challenge: "Users and maintainers need clear guidance for operating and configuring a complex platform.",
    solution: "A documentation-as-code website with user, administrator and technical guides.",
    contribution:
      "Sole author: information architecture, writing, technical explanations and maintenance of documentation.",
    architecture: ["Markdown content", "MkDocs build", "Documentation website"],
    learning: "Documentation should be organized around reader tasks and maintained alongside software.",
    outcome: "Internal documentation; only a conceptual example is shown.",
  },
  "eq-docs": {
    challenge: "Manually maintained technical references can become outdated as systems evolve.",
    solution:
      "A team-built documentation approach integrating generated metadata references and publishing workflows.",
    contribution: "Group project: built and maintained together with the team.",
    architecture: ["Metadata source", "Documentation generators", "Markdown", "CI/CD", "Documentation site"],
    learning: "Generated references and human-written guidance serve complementary purposes.",
    outcome: "Internal project; implementation details and internal references are omitted.",
  },
  design: {
    challenge: "A team needs consistent design decisions across applications and AI-assisted development.",
    solution: "Practical design guidelines for people and structured reference instructions for AI tools.",
    contribution:
      "Sole author of the team guidelines, adapting existing design standards rather than claiming authorship of the underlying brand system.",
    architecture: ["Existing design standards", "Team guidance", "AI reference", "Documentation site"],
    learning: "Clear reusable rules help translate design intent into implementation.",
    outcome: "Internal guidelines; no proprietary brand assets are reproduced.",
  },
  "dk-power-watch": {
    challenge: "In West Denmark one day can run from 170 g of CO₂ per kWh at night to 45 g in the evening, and the price often swings just as much. Households can move flexible use such as an electric car or a dishwasher, but they need to know when. Which hours tomorrow are cleanest and cheapest, and can that be predicted honestly from what is known the evening before?",
    solution:
      "Two numbers, one answer. Tomorrow’s day-ahead price is known from the power exchange; CO₂ is not, so a model forecasts it every evening after Energinet publishes its wind and solar forecast at 18:00. The dashboard ranks every hour on both, names the best three hours in a row and the worst ones, and explains in plain words why wind makes power cheap and clean at once and how good the forecast has been so far.",
    contribution:
      "I am the author of the whole project: the API client with retries, the data store, one hourly price series across Energinet’s 2025 switch to 15-minute prices, the analysis, the model and its evaluation, the daily GitHub Action, the dashboard and 24 offline tests, with AI support in coding.",
    architecture: ["Energi Data Service API", "Daily GitHub Action", "Monthly CSV files", "Model retrained daily", "Dashboard on GitHub Pages"],
    learning:
      "With data that changes this fast, recent history beats more history: training on the last two years gave a better model than all years. And an honest score needs a split by time and features that only use what was known the evening before, checked by a test.",
    outcome: "Live dashboard updated every evening. On 2026 test data the model’s error is 15.5 g/kWh in DK1 against 35.3 for the best naive forecast (−56 %), and its chosen hours give 90 % of the possible CO₂ saving.",
  },
  "dk-offshore-watch": {
    challenge: "Crew boats can only take technicians to a turbine when the waves allow a safe step across, and planners use a limit of about 1.5 m from the literature. Does that hold in real operations, and how many workable days does it give each Danish offshore farm through the year? And can it be answered from public data alone, without exposing any single vessel?",
    solution:
      "Measure it instead of assuming it. A year of public AIS positions becomes vessel visits per day, hourly waves per farm come from a wave model, and an S-shaped curve with a calm-weather ceiling finds the wave height where the share of boats out halves. Four years of waves then give workable days for every farm, and a static website explains it all in plain words before any chart.",
    contribution:
      "The project covers the downloads with retries, the DuckDB filter over 240 GB of daily AIS files, visit detection and vessel classes, the wind farm dictionary from the turbine register and EMODnet, the curve fitting with bootstrap intervals, the check on 2024, the next-day test, the privacy guard, the website, the GitHub Actions and 76 offline tests.",
    architecture: ["DMA AIS, Open-Meteo, ENS register", "DuckDB filter, local only", "Visits and daily counts", "Wave limit and workable days", "Website on GitHub Pages"],
    learning:
      "The model has to fit the question: a plain S-curve read the lack of work in winter as a lower wave limit (0.99 m in winter), and a ceiling for calm-weather activity fixed that. And privacy has to be designed in from the first step, not checked at the end: counts per area with at least 3 vessels, and never a total that would reveal the rest.",
    outcome: "Live website. Wave limit 1.46 m (95 % interval 1.41–1.50 m) from 2,465 vessel-days at Horns Rev; on four months it had not seen, the wave curve predicted the number of boats out to within 0.6 a day, against 1.6 for “same as yesterday”. The 2024 check gave 1.51 m, under a rule written down before the data was looked at.",
  },
  brickops: {
    challenge:
      "A strategic manufacturing project needs more than a plan: weekly status, risks, change requests and figures a steering committee can trust, consistent across Excel, Power BI and the slides.",
    solution:
      "One synthetic dataset and one calculation module generate every deliverable: an advanced Excel workbook, a Power BI report, a status report and governance pack, a steering committee deck, Power Platform designs and a case study website.",
    contribution:
      "I am the author of the whole project: the scenario, the data generator and capacity model, the Excel and Power BI builds, the governance documents, the Power Platform designs, the AI workflow and the website, with AI support in coding.",
    architecture: ["Python generator, seed 42", "Calculation module", "Excel workbook + Power BI", "Status report, governance and deck", "React case study site"],
    learning:
      "A figure is only useful if it means the same thing everywhere. Generating every file from one dataset, and testing the website's TypeScript port against the Python results, made that true.",
    outcome: "Public on GitHub with a live case study site; every push lints, tests, builds and deploys it.",
  },
  "sql-reliability-lab": {
    challenge: "Backups are often trusted because the job is green, not because anybody restored them. How do you know that a database will come back after a crash, a mistake, a bad disk or the loss of a whole server, and how many confirmed orders would be missing?",
    solution:
      "Practise it, every night, and measure from the customer’s side. A client places orders all the time and writes down each one the shop confirmed. After every failure and recovery that list is compared with the database, so lost orders are counted and downtime is the real gap between two confirmed orders.",
    contribution:
      "The project turns the work I did as a SQL Server DBA into something that runs and can be checked: log backups and restore chains, point-in-time and page restore, recovery on a second server, integrity checks, the nightly workflow and the results page. The five tests follow the failures a DBA has to be ready for.",
    architecture: ["Client placing orders", "SQL Server primary, in Docker", "Full, differential and log backups", "Standby server for restores", "Results page on GitHub Pages"],
    learning:
      "A check is worth little until it has said no. One check caught an error in the measurement itself: the failure was time-stamped a moment too early, while the server was still confirming orders. And a damaged copy of a backup is part of every run, because the restore test has to refuse it.",
    outcome: "Public lab with a nightly run. First run on GitHub Actions, 18 December 2026: all five tests passed, with 2.6 to 4.5 seconds without orders in three drills and no interruption while a damaged page was restored.",
  },
  "query-clinic": {
    challenge:
      "A query can run without an error and still return the wrong rows, read a whole table or change every row in it. Pasting it into an AI chat can help, but then the query leaves the computer, and the new version may drop a filter without saying so.",
    solution:
      "Twenty rules that run in the browser, each with the reason, the advice and its own tests. For anyone who wants AI as well, the page can hide the values, writes the prompt and compares the answer with the original: are the tables, columns, filters and values still the same?",
    contribution:
      "The idea and the scope: a query doctor that costs nothing to use, with tested rules as the main diagnosis, a small model in the browser as an option, and a ready prompt for a stronger one. The project covers the rule engine in C#, the page, the tests and the deployment.",
    architecture: ["T-SQL in the editor", "ScriptDom parser in WebAssembly", "20 rules in C#", "React interface with fixes", "GitHub Pages"],
    learning:
      "Decide what is good enough before trying a model. The limit of 8 out of 10 was part of the plan, and both models missed it. Reading their answers said more than the score: some rewrites that passed were still wrong. One had lost a filter and one sorted by another column, and the check now notices both.",
    outcome: "Live and public on GitHub. Every push runs 224 tests of the engine, 19 of the page’s logic and 28 in a real browser, at desktop and phone size.",
  },
  "dinner-not-found": {
    challenge:
      "The same ingredient has many names. One recipe asks for scallions and the next one for spring onions, a Polish sentence says “ryżu” where a dictionary says “ryż”, and the recipes themselves are wiki pages written by many volunteers. A search that misses one name shows the wrong dinner, or none.",
    solution:
      "A dictionary of 783 ingredients that knows English and Polish word endings and phrases such as “no onions”. The page suggests ingredients while you type, shows what it understood and names the words it does not know, so a mistake is easy to see and to correct.",
    contribution:
      "The idea, the name and the look: a cookbook index that breaks into a browser error. The project covers preparing the recipes, the dictionary, the search, the wild card and its check, the page in two languages, the tests and the deployment.",
    architecture: ["Open recipe collections", "Cleaning scripts in Python and TypeScript", "One name per ingredient", "Search in the browser", "GitHub Pages"],
    learning:
      "Test the idea before building on it. The limit was set first: 27 of 30 new sentences read perfectly. The dictionary got 24, and a small language model 26, for about 130 MB more to download. So the page does not ask anyone to trust free sentences. It suggests words and always shows its list. The wild card went the same way: it got 20 of 30 against a limit of 24 and stayed off the site until a second trial, with 30 new fridges, got 25.",
    outcome: "Live and public on GitHub, in English and Polish, with every trial written down next to the code, also the failed ones. Every push runs 36 tests before the site is published.",
  },
  "so-whats-the-plan": {
    challenge:
      "A list of good places is not a plan. The museum closes at five, the restaurant is across the city and the bar does not let children in. Open map data knows where places are, but often not when they are open or what they are like.",
    solution:
      "A planner that tries sequences such as “museum, dinner, drink” and keeps the best one that fits the time, the budget, the opening hours and walks of at most 15 minutes. A language model read the guide’s descriptions once, while the data was prepared, and a program checked its answers.",
    contribution:
      "The direction of the project and the design, chosen from three proposals: one page where the light of the hour is the main thing you see. The project covers collecting the data, the planner, its trials, the map, the website, the tests and the deployment.",
    architecture: ["OpenStreetMap and Wikivoyage", "Facts read by a local language model", "Hours checked on the places’ own websites", "Planner in the browser", "GitHub Pages"],
    learning:
      "Open data is good at where and weak at when. Plans that passed on paper failed on the places’ own websites: 10 of 12 became 8. After the hours of the 54 most used places were checked at the source, the next round gave 10 of 12 under the stricter rule.",
    outcome: "Still in progress, but already live and public on GitHub, with all four trials written down, also the two that missed the limit. Every push runs 35 tests before the site is published.",
  },
  "brickops-handbook": {
    challenge:
      "BrickOps has many parts and several kinds of reader. Its rules were spread over a dozen Markdown files, and the DAX formulas could be read only inside the Power BI model.",
    solution:
      "One MkDocs site with a guide per reader. Existing Markdown is published from where it lives, and the measure, table and report pages are generated from the Power BI project.",
    contribution:
      "I am the author of the whole project: the structure, the guides, the Python code that converts and generates pages, the consistency checks and the deployment, with AI support in coding.",
    architecture: ["Markdown and Power BI project", "Python page generator", "MkDocs Material, strict build", "GitHub Pages"],
    learning:
      "Documentation is also a test. Putting the rules next to each other showed that two documents gave a different approval limit for change requests than the governance rule.",
    outcome: "Live next to the BrickOps site. A broken link, or a KPI described in two ways, stops the release.",
  },
  rebite: {
    challenge: "Delivery apps remember what you ordered, but not whether it was any good, so the disappointing dish gets ordered twice and the great one gets forgotten.",
    solution:
      "A mobile-first diary: every order is a dish, a restaurant, a rating and a verdict, shown as favourites, restaurant pages and a searchable history, with your last verdict brought back when you log the same dish.",
    contribution:
      "I am the author of the whole project: the idea, the data model and security policies, the React app, sign-in, tests and deployment, with AI support in coding. The chef artwork was generated with AI for the project.",
    architecture: ["React + TypeScript PWA", "Supabase Auth: email link or code", "Postgres with Row Level Security", "Private photo storage", "Vercel"],
    learning:
      "An app installed on an iPhone home screen keeps its own storage, apart from Safari, so the sign-in link in an email logs you in to the wrong place. A one-time code typed into the app itself fixes it.",
    outcome: "Live on Vercel and in use, installable on Android and iPhone, with a demo that needs no account and 38 tests in Vitest.",
  },
  slava: {
    challenge: "Make a strategy game with the calm of a village and the noise of a war, where every person matters, and let anybody try it from a link.",
    solution:
      "An economy built on a herd instead of mines: cows find grass, walk home and bring milk. Small armies of named people with 24 trades, ten large maps with their own colours and seasons, computer villages that live by the same rules as the player, and one game for the computer and the browser.",
    contribution:
      "I am the author: the idea, the game design and the rules, the art direction and the development, with AI support in coding and in making the artwork. I play the versions, decide what stays and what changes, and the project keeps a log of 118 decisions with their reasons and their price.",
    architecture: ["Orders from people and computers", "World, one step function", "Snapshot of the whole game", "Drawing that only reads", "Browser and computer version"],
    learning:
      "Measure before you optimise. The slowest part of a frame in the browser turned out to be a single question that the engine asks the graphics card: 9.5 of the 11.8 ms of work.",
    outcome: "A public prototype that anybody can play from a link, with a whole campaign, four ways to play and 333 automated tests. Nobody but me has tried the campaign yet, so how hard it is for others is still an open question.",
  },
  "witch-and-whiskers": {
    challenge: "Make a small game that is cosy and funny, easy to understand from the first screen, and still worth replaying.",
    solution:
      "A turn-based roguelike where nothing moves while you think: a cellar built anew from a seed on every attempt, a cat with a mind of his own, charm or hex sides for every spell that lead to four endings, a kitchen home base that keeps your progress, and a Daily Cellar that is the same for everybody.",
    contribution:
      "I am the author: the idea, the story and characters, the game design and the balance targets, a specification for every feature, and play-testing and review of every change, with AI support in coding and in making the artwork. I also set up the quality checks: the route checker, the balance bot and the browser tests.",
    architecture: ["Rules engine in JavaScript, also runs in Node", "Canvas drawing, texts and sound", "Python sprite and build tools", "One HTML file", "GitHub Pages"],
    learning:
      "Keeping the rules separate from the drawing pays off twice: the same code runs a balance bot in Node, and a route checker can prove that 400 random cellars can all be finished.",
    outcome: "Playable in any browser and on a phone, published by GitHub Actions after 67 browser tests pass, in English and Polish, with a v1.3.0 release you can download as one file.",
  },
  bestiary: {
    challenge: "At the table, players and game masters need to find a monster and read its stats in seconds.",
    solution:
      "A static React and TypeScript app: monster data is fetched once at build time into a typed JSON file, then searched, filtered and sorted in the browser, with a stat block page for every monster.",
    contribution:
      "I am the author of this version, from the data script and the typed data model to the UI, tests, CI and deployment, with AI support in coding. It grew out of an earlier team-built prototype that loaded every monster from the API at run time.",
    architecture: ["D&D 5e API", "Build-time data script", "Typed static JSON", "React + TypeScript UI", "GitHub Pages"],
    learning:
      "Moving data work to build time removes hundreds of run-time requests, makes the app instant and keeps builds and tests independent of an external API.",
    outcome: "Live on GitHub Pages with search, filters, stat blocks, similar monsters (k-NN) and the encounter builder, covered by 98 tests.",
  },
  analytics: {
    challenge: "Different operational audiences need different levels of reporting detail.",
    solution:
      "Six Power BI report pages, each aimed at a different audience: overview, performance, trends, turbine lifecycle, equipment health and motion sensors.",
    contribution:
      "Prepared the reporting prototype and presented a proposed full-system expansion during recruitment.",
    architecture: ["Example datasets", "Power BI data model", "DAX measures", "Interactive report"],
    learning: "Audience-specific KPIs and consistent data relationships improve reporting usability.",
    outcome:
      "Recruitment prototype only; proposed SQL, Power Apps and automation extensions were not deployed.",
  },
};

// ── Homepage content (moved out of App.tsx so everything editable lives here) ──
export const stats = [
  { value: "~500", label: "SQL Server instances in the enterprise environment I supported at Atos" },
  { value: "12 TB+", label: "Largest databases I administered" },
  { value: "24/7", label: "On-call rotations in enterprise IT" },
];

export const experience = [
  {
    period: "2026",
    title: "Digitalization Developer",
    org: "Omterra · Enterprise automation",
    icon: "workflow",
    current: true,
  },
  {
    period: "2024 — 2028",
    title: "BEng Software Engineering",
    org: "VIA University College · expected 2028",
    body: "Specialisation: Machine Learning and AI Engineering.",
    icon: "graduation",
  },
  {
    period: "2019 — 2022",
    title: "SQL Server Database Administrator",
    org: "Atos · Enterprise IT · Capacity coordination",
    body: "Around 500 SQL Server instances (2008–2019 and Azure SQL): Always On high availability, migrations and upgrades, backup and recovery, performance tuning, health checks, capacity and lifecycle planning, BI support (SSIS, SSRS) and 24/7 on-call. Databases exceeding 12 TB.",
    icon: "database",
  },
];

export const skills: [string, string, string[]][] = [
  ["Data", "database", ["SQL Server", "Always On", "SSIS / SSRS", "Azure SQL", "PostgreSQL", "Power BI"]],
  ["AI & ML", "science", ["Python", "Machine learning", "ML & AI specialisation"]],
  ["Automation", "workflow", ["Power Platform", "Power Automate", "Dataverse"]],
  ["Backend", "server", [".NET", "C#", "Java", "Spring Boot", "gRPC"]],
  ["Frontend", "monitor", ["React", "TypeScript", "Blazor"]],
  ["Tools", "cpu", ["Git", "Docker", "MkDocs", "MQTT"]],
  ["Languages", "globe", ["English · C1", "Polish · native", "Danish · A2"]],
];


// ── Screenshots on project pages (files live in /public/shots) ──
export type Shot = { src: string; caption: string; anim?: boolean; wide?: boolean; hd?: boolean; video?: boolean; tall?: boolean; chart?: boolean };
export const galleries: Record<string, { note: string; shots: Shot[]; title?: string; eyebrow?: string }> = {
  "dk-power-watch": {
    eyebrow: "DASHBOARD AND FINDINGS",
    title: "What it shows",
    note: "Screens from the live dashboard (6 December 2026; the accuracy section 19 December), then charts from the notebooks. Click any image to open it full size.",
    shots: [
      { src: "dk-dashboard", caption: "The answer first: tomorrow’s best three hours, how much cleaner and cheaper they are than the day’s average, and the worst time to avoid", wide: true },
      { src: "dk-day", caption: "Hour by hour: CO₂, price and both combined, from green (best hour of the day) to red (worst); switch between yesterday, today and tomorrow" },
      { src: "dk-day-dark", caption: "The same view in dark mode, with separate cards that explain each number in plain words" },
      { src: "dk-history", caption: "The last 30 days as a heat map: one row per day, one square per hour; click a day to see it hour by hour" },
      { src: "dk-co2-hour", caption: "The pattern behind it, 2019–2025: from spring to autumn midday is greenest, in winter the night", chart: true },
      { src: "dk-why", caption: "Why CO₂ and price go together: calm hours in West Denmark cost about 100 EUR/MWh at 148 g/kWh, very windy hours 36 EUR/MWh at 25 g/kWh", wide: true },
      { src: "dk-wind", caption: "Price and CO₂ against the wind share: the more wind, the cheaper and cleaner", chart: true },
      { src: "dk-co2-monthly", caption: "CO₂ per kWh by month: West Denmark fell from 199 g in 2021 to 51 g in 2025", chart: true },
      { src: "dk-accuracy", caption: "How good the forecast is, told on the page itself: about 90 % of the possible CO₂ saving on test data, 86 % for the last 14 published forecasts, and which of them went online late", wide: true },
      { src: "dk-model-mae", caption: "Forecast error on 2026 test data: 15.5 g/kWh in West Denmark against 35.3 for “same hour two days earlier”", chart: true },
      { src: "dk-model-week", caption: "Forecast against measured CO₂ in a typical test week", chart: true },
    ],
  },
  "dk-offshore-watch": {
    eyebrow: "WEBSITE AND FINDINGS",
    title: "What it shows",
    note: "Screens from the live website, then charts from the analysis. Click any image to open it full size.",
    shots: [
      { src: "dko-answer", caption: "The answer first: crew boats stay in port above 1.46 m waves, next to the 1.5 m from the literature, with how many boats go out on calm and rough days", wide: true },
      { src: "dko-study", caption: "What was studied, why and how, in plain words before any chart: the question, why it matters, the four steps and the findings" },
      { src: "dko-limit", caption: "The wave limit: each dot is a group of days with similar waves; the share of boats out halves at 1.46 m, almost the same in every season" },
      { src: "dko-validation", caption: "Another year: the curve was fitted on 2025 only, and the full dots of 2024 follow it. The limit was 1.51 m, against 1.45 m in the same months of 2025" },
      { src: "dko-days", caption: "Day by day in 2025: how many crew boats went out, and how rough the sea was; storms show up as gaps in the boats" },
      { src: "dko-workable", caption: "Workable days per farm and month, 2022–2025: about a third of winter days in the North Sea, almost every day in the inner Danish waters" },
      { src: "dko-curve", caption: "The fitted curve with a calm-weather ceiling, from the analysis", chart: true },
      { src: "dko-workable-chart", caption: "Workable days per farm by month, from the analysis", chart: true },
    ],
  },
  "ml-coursework": {
    eyebrow: "FROM THE NOTEBOOKS",
    title: "Seventeen pictures, six questions",
    note: "Charts, code and outputs straight from the notebooks, in their order after the first picture. Click any image to open it full size.",
    shots: [
      { src: "ml-kmeans", caption: "Notebook 6. The election without labels: k-means finds five groups of candidates from their answers alone. The crosses are the centres of the groups", wide: true, chart: true },
      { src: "ml-normal-equation", caption: "Notebook 1. Linear regression in one line of NumPy, before any library. On unscaled data it fails, with coefficients in the billions", wide: true, chart: true },
      { src: "ml-price-matrix", caption: "Car prices, all columns: battery, power and original price overlap strongly", chart: true },
      { src: "ml-price-correlation", caption: "The same data after dropping overlapping columns: quicker and newer cars cost more", chart: true },
      { src: "ml-party-disagreement", caption: "Notebook 2. How much candidates of the same Danish party disagree with each other", chart: true },
      { src: "ml-tree", caption: "A single decision tree guessing the party from the answers: 74% right. A forest of a hundred trees reaches 89%", chart: true },
      { src: "ml-mushroom-matrix", caption: "Notebook 3. Of 6,840 poisonous mushrooms in the test set, only 85 were called edible. The price: many good ones rejected", chart: true },
      { src: "ml-roc", caption: "ROC curve of the mushroom classifier: how well it separates the two classes at every threshold", chart: true },
      { src: "ml-planet-classes", caption: "Notebook 4. NASA’s Kepler signals: half of them turn out to be false alarms", chart: true },
      { src: "ml-planet-svm", caption: "The SVM on the test set: confirmed planets are found well, candidates are easily confused with them", chart: true },
      { src: "ml-learning", caption: "Notebook 5. The neural network learning to read film reviews: training stops when the validation loss no longer falls", chart: true },
      { src: "ml-sentences", caption: "The network judges reviews we wrote ourselves. Close to 1 is positive, close to 0 negative", chart: true },
      { src: "ml-variance", caption: "Notebook 6. How many dimensions an election needs: one axis explains 46% of the answers, 26 explain about 90%", chart: true },
      { src: "ml-elbow", caption: "Choosing the number of groups: the curve bends at five", chart: true },
      { src: "ml-parties", caption: "Where each party stands on average, on the two main axes found by PCA", chart: true },
      { src: "ml-dbscan", caption: "The same candidates grouped by DBSCAN, which leaves out those who fit nowhere (black)", chart: true },
      { src: "ml-k-values", caption: "k-means for two to ten groups, compared side by side before settling on five", wide: true, chart: true },
    ],
  },
  viacalendar: {
    note: "From the running system and the project report. The recording is sped up; all events are test data. Click any image to open it full size.",
    shots: [
      { src: "cal-flow", caption: "Creating an event: name, tag, start and end, and there it is in the week view", wide: true, anim: true },
      { src: "cal-trace", caption: "One event through the whole system: the client posts it to the Web API (top), the Java server gets the list request over gRPC and queries the database (middle), and the event is saved in PostgreSQL (bottom)", wide: true },
      { src: "cal-routing", caption: "The heart of the Java server: one gRPC entry point finds the right handler, runs it and packs the answer", chart: true },
      { src: "cal-database", caption: "The database: users, groups, calendars and events", chart: true },
      { src: "cal-week", caption: "The week view; day, month and agenda are one click away" },
      { src: "cal-handlers", caption: "Adding a new kind of data needs no change here: Spring collects every handler into one map", chart: true },
    ],
  },
  sep2: {
    note: "The JavaFX client connected to the server, from the project’s demo recordings and report. All bookings are test data. Click any image to open it full size.",
    shots: [
      { src: "hotel-flow", caption: "A guest books a room, sees the price and the new booking, then reserves a table for dinner", wide: true, anim: true },
      { src: "hotel-booked", caption: "Your reservations: change the dates or the room, or cancel" },
      { src: "hotel-dining", caption: "Reserving a table: pick a day and an hour" },
      { src: "hotel-prices", caption: "Manager: changing the price of a room or a reservation type, here in the light theme" },
      { src: "hotel-staff", caption: "Manager: adding an employee and choosing a position" },
      { src: "hotel-menus", caption: "One application, three roles: each sees only its own menu" },
      { src: "hotel-error", caption: "When the server disappears, the client says so in plain words" },
      { src: "hotel-database", caption: "The database: rooms, reservations, dining, people and their accounts", wide: true, chart: true },
    ],
  },
  plantify: {
    note: "App screenshots: the React frontend running locally with sample data in place of the backend and ML. Photos and video: from building and testing the pot.",
    shots: [
      { src: "plantify-dashboard", caption: "Plant dashboard: live sensor values around the smart pot, with its water level", wide: true },
      { src: "plantify-history", caption: "Soil humidity history from recent sensor readings" },
      { src: "plantify-similar", caption: "ML recommendations: plants suited to the same conditions" },
      { src: "plantify-add", caption: "Adding a plant by its device MAC address and optimal values" },
      { src: "plantify-login", caption: "Sign-in screen" },
      { src: "plantify-pot", caption: "The finished smart pot: a 3D-printed casing around the plant, sensors and water reservoir", tall: true },
      { src: "plantify-watering", caption: "Testing automatic watering: the pump moves water from the tank into the pot", video: true, tall: true },
      { src: "plantify-board", caption: "The sensor board: temperature and humidity, light, soil moisture, an ultrasonic water-level sensor and Wi-Fi", tall: true },
      { src: "plantify-workbench", caption: "Building it: firmware on the laptop, pump, tubing and sensors on the bench", tall: true },
    ],
  },
  brickops: {
    eyebrow: "THE KIT",
    title: "What it looks like",
    note: "From the live case study site, the Excel workbook, the Power BI report and the steering committee deck. All data is synthetic. Click any image to open it full size.",
    shots: [
      { src: "bo-flow", caption: "Material Flow Lab: switching scenarios moves the bottleneck from the conveyor to moulding, then to sorting, with throughput and the business case recalculated live", anim: true, wide: true },
      { src: "bo-home", caption: "The case in one card: 104.5 boxes an hour today, 119.6 after the upgrade, and this week's decision for the steering committee" },
      { src: "bo-case-study", caption: "The case study in nine steps, from moulding 101 and the equipment data to the decision" },
      { src: "bo-portfolio", caption: "Portfolio view of 22 projects across 6 sites: budget against forecast and actual cost, health by the governance rules" },
      { src: "bo-governance", caption: "Governance: the weekly cycle from register update to steering committee, a 5×5 risk heatmap and the live risk form" },
      { src: "bo-powerbi", caption: "Power BI, Executive Overview: one of five pages on a star schema with 35 documented DAX measures", chart: true },
      { src: "bo-excel", caption: "Excel dashboard: structured tables with dynamic arrays, PivotTables with slicers, Scenario Manager and Power Query", chart: true },
      { src: "bo-deck", caption: "Steering committee deck, executive summary: ten slides from the problem to one decision", chart: true },
      { src: "bo-mobile", caption: "The whole case study works on a phone" },
    ],
  },
  "sql-reliability-lab": {
    eyebrow: "RESULTS PAGE",
    title: "What it shows",
    note: "A replay drawn from the measurements of one drill, then screens from the live page after the first run on GitHub Actions, 18 December 2026. The numbers change a little every night. Click any image to open it full size.",
    shots: [
      { src: "sl-replay", caption: "A replay of the lost-server drill of 19 December 2026, in real time: orders stop, a script restores the shop on the spare server, and orders flow again after 2.4 seconds. In orange, the 96 orders that came in after the last log backup and are lost", anim: true, wide: true },
      { src: "sl-results", caption: "Four ways to break a database: confirmed orders per half second, with the moment of the failure and the gap until orders flow again", wide: true },
      { src: "sl-repairs", caption: "Step by step: a deleted table is restored to just before the mistake with no order lost (left), and a lost server is rebuilt from the backup files alone (right). In orange, the orders placed since the last log backup, which are gone", wide: true },
      { src: "sl-backup", caption: "The restore test: the content is compared, and a backup damaged on purpose has to be refused", wide: true },
      { src: "sl-dark", caption: "The same page in dark mode: the verdict comes first, the details below" },
      { src: "sl-history", caption: "Earlier runs side by side, and what the numbers can and cannot tell" },
    ],
  },
  "query-clinic": {
    eyebrow: "THE SITE",
    title: "What it looks like",
    note: "From the live site, with its sample queries. Click any image to open it full size.",
    shots: [
      { src: "qc-animation", caption: "A query is pasted, six problems are underlined, and one click fixes two of them", anim: true, wide: true },
      { src: "qc-measured", caption: "Measured on SQL Server 2025, before and after each fix: slow queries on the left, wrong results on the right. Two rows show no gain", wide: true },
      { src: "qc-diagnosis", caption: "The diagnosis: 14 of 20 checks passed, with every problem underlined in the query" },
      { src: "qc-fixes", caption: "A fix is shown as old and new lines before it is used, with what it depends on" },
      { src: "qc-answer", caption: "Checking a query that came back from an AI chat: here the filter on Country got lost on the way" },
      { src: "qc-checks", caption: "Each of the 20 checks has an example it catches and one it leaves alone. Both are also its tests" },
      { src: "qc-dark", caption: "Dark theme: a value pasted into dynamic SQL comes first, because it is the most urgent" },
      { src: "qc-phone", caption: "On a phone the query comes first", tall: true },
      { src: "qc-phone-report", caption: "The diagnosis follows below it", tall: true },
    ],
  },
  "dinner-not-found": {
    eyebrow: "THE SITE",
    title: "What it looks like",
    note: "From the live site. Click any image to open it full size.",
    shots: [
      { src: "dn-index", caption: "Your ingredients, the dishes under them, and what is missing where a page number would be" },
      { src: "dn-wild", caption: "The wild card: a dish invented by AI from what is in the fridge, checked by a program and stamped “Nobody cooked this”" },
      { src: "dn-error", caption: "Nothing but a mango: the cookbook turns into a browser error, with real advice in it" },
      { src: "dn-polish", caption: "A Polish sentence, read into a list. The word it does not know, “gwoździe” (nails), is named below" },
      { src: "dn-polish-page", caption: "The whole page in Polish, with a saved wild card. The recipes themselves stay in English" },
      { src: "dn-suggest", caption: "Suggestions while typing, next to the index of ingredients" },
      { src: "dn-phone", caption: "On a phone the index comes first", tall: true },
      { src: "dn-phone-recipe", caption: "The recipe opens in its place, with your ingredients highlighted", tall: true },
    ],
  },
  "so-whats-the-plan": {
    eyebrow: "THE SITE",
    title: "What it looks like",
    note: "Recorded and photographed on the live site. Click any image to open it full size.",
    shots: [
      { src: "sp-evening-light", caption: "One June evening from 17:00 to 22:00: the light, the colours and the shadows follow the real sun over Aarhus", wide: true, anim: true },
      { src: "sp-evening", caption: "A date on a Thursday in June: dinner, a view from a roof, and two places for a drink" },
      { src: "sp-night", caption: "With friends in December, when it is dark before five. The map changes to night colours" },
      { src: "sp-family", caption: "A Saturday with children and a small budget: a swim, a bakery, the library and burgers" },
      { src: "sp-phone", caption: "On a phone the map stays on top", tall: true },
      { src: "sp-phone2", caption: "The stops, with prices and the date when the hours were checked", tall: true },
    ],
  },
  "brickops-handbook": {
    eyebrow: "THE SITE",
    title: "What it looks like",
    note: "From the live handbook. All data is synthetic. Click any image to open it full size.",
    shots: [
      { src: "hb-lineage", caption: "From a number on a report page to the column behind it, recorded in the handbook: Budget Variance %, the measures it is built from, then DimProject[Budget]", anim: true, wide: true },
      { src: "hb-home", caption: "The home page: a two-minute tour, then a guide for each reader" },
      { src: "hb-measure", caption: "A generated measure page: the DAX formula, what it is built from, what uses it and where it is shown" },
      { src: "hb-risk", caption: "User guide: how to record and score a risk. The matrix is drawn from the same rating bands as the calculations" },
      { src: "hb-process", caption: "Administrator guide: process maps as diagrams written in text, here in dark mode" },
      { src: "hb-search", caption: "Search finds a measure, its formula and the pages that mention it" },
      { src: "hb-model", caption: "The data model, drawn from the Power BI file itself, so the picture cannot go out of date" },
      { src: "hb-capacity", caption: "Technical guide: the capacity model explained as one table of formulas" },
      { src: "hb-weekly", caption: "User guide: who writes the weekly report, when, and how, step by step" },
    ],
  },
  rebite: {
    eyebrow: "THE APP",
    title: "What it looks like",
    note: "Captured with Playwright on a 390 px phone screen, in demo mode with sample orders. Click any image to open it full size.",
    shots: [
      { src: "rb-overview", caption: "Home, a new order that brings back what you thought last time, the ANOTHER! reaction and a restaurant page with an Order again button", wide: true },
      { src: "rb-flow", caption: "Logging a meal in about 15 seconds, recorded in the app: name, restaurant, five stars, ANOTHER! and the chef’s reaction, then Save", anim: true, wide: true },
      { src: "rb-add", caption: "Logging a meal: name, restaurant, stars and a verdict are enough; ANOTHER! adds it to Favourites with a cheer from the chef" },
      { src: "rb-reactions", caption: "The chef reacts to every rating and verdict: five stars, Never again (flagged the next time you open that restaurant) and a maybe" },
      { src: "rb-chef", caption: "The chef’s animated reactions for ANOTHER! and five stars, shown full screen in the app", anim: true },
      { src: "rb-stickers", caption: "The chef’s sticker set: ANOTHER!, so good, a maybe, ordered, never again and welcome" },
      { src: "rb-history", caption: "History with search and filters, grouped by month, and Favourites: every dish whose latest verdict is ANOTHER!" },
      { src: "rb-restaurant", caption: "One restaurant: what to order again, maybe or skip, a link back to the delivery app, and the reminder when you log the same dish" },
      { src: "rb-dark", caption: "Dark theme, following the phone’s setting or chosen in Profile" },
      { src: "rb-signin", caption: "Sign-in with an email link or code, no password; Profile with theme, currency, chef reactions and a download of the whole diary" },
    ],
  },
  slava: {
    eyebrow: "THE GAME",
    title: "What it looks like",
    note: "Pictures and films from the running game. For the films a script set up some of the scenes and hid the panels. Click any image to open it full size.",
    shots: [
      { src: "slava-title", caption: "The first screen: behind the sign a village lives its own life while night falls and woodcutters build a house", anim: true, wide: true },
      { src: "slava-milk", caption: "The herd pays for everything: cows find the best grass by themselves and bring the milk home", anim: true, hd: true },
      { src: "slava-shrine", caption: "Four woodcutters put up a shrine: a stone foundation, log walls, a roof, and smoke at the end", anim: true, hd: true },
      { src: "slava-trades", caption: "Eight trades, each with the two specialists it can become: from the woodcutter with an axeman and a carpenter to the gusli player, whose music makes everybody around fight faster", wide: true },
      { src: "slava-story", caption: "The campaign is told by painted heroes; here the gusli player begins the second mission", hd: true },
      { src: "slava-who-goes", caption: "After a victory you choose up to three people who go on to the next village, with their name, promotion and animal", hd: true },
      { src: "slava-night-raid", caption: "Golden Fields at night: the army meets a raid by the barn, two minutes before dawn", hd: true },
      { src: "slava-cart", caption: "Perun’s Pass: a cart of amber with its guards rolls down a snowy road, and the house spirit gives advice", hd: true },
      { src: "slava-lands", caption: "Nine lands, each with its own colours, plants and season. The ground is painted by a shader while you play, so it stays sharp at every zoom", wide: true },
      { src: "slava-storm", caption: "Storming the bandits’ camp: priests call lightning, and burning towers fall", anim: true, hd: true },
      { src: "slava-village-war", caption: "War of three villages on the Amber Coast; here computers play all of them, by the same rules as a person", hd: true },
      { src: "slava-fog", caption: "Fog of war: land that nobody has seen is blank parchment, and an army has just walked out of it", hd: true },
      { src: "slava-night", caption: "A village at night: smoke over the roofs, light in the windows and doors, and the herd between the houses", hd: true },
    ],
  },
  "witch-and-whiskers": {
    eyebrow: "THE GAME",
    title: "What it looks like",
    note: "Screenshots, a recording of real play and sheets drawn from the game’s own sprites, all from the published game. Click any image to open it full size.",
    shots: [
      { src: "ww-kitchen", caption: "The kitchen, the family’s home base, with Daffy asleep in his bed: Mama Witch sells defence, Nana Witch attack and the Grimoire helps you learn, and the trophy shelf fills with things brought home from the cellar", wide: true },
      { src: "ww-play", caption: "A few turns in Nana’s Jam Pantry, recorded in the browser: Catnip sends Whiskers at a grumpy jam, the broom does the rest, and a rare golden mouse waits by its hole", anim: true },
      { src: "ww-board", caption: "Nana’s Jam Pantry: sticky jam on the floor, jars to break and a grumpy jam; every tool explains itself on the right" },
      { src: "ww-rooms", caption: "Eight of the fourteen explore rooms, each with its own trick: toy blocks, a vain mirror who locks the stairs, soap, conveyor belts, an owl who wants her book back, a dark cave, hedgehogs and lightning", wide: true },
      { src: "ww-boss", caption: "Professor Patchwork, a teddy bear sewn from failed experiments, introduces himself before the fight" },
      { src: "ww-grimble", caption: "The Heart Beneath the House: the final fight with the redrawn Grimble, his health bar on the top wall; he borrows a trick from every boss you met" },
      { src: "ww-enemies", caption: "Enemies: Grimble the thief, the seven bosses and everybody else who lives in the cellar, each with one trick and something that beats it, drawn from the game’s own sprites", wide: true },
      { src: "ww-friends", caption: "Friends: the family, Mrs. Hoot the librarian, Great-Grandma Agatha, Daffy the dog and the nine strangers on the stairs", wide: true },
      { src: "ww-skills", caption: "After every floor, pick one of three cards: here a charm for Swap, a hex for the broom and a plain skill. Picking one side closes the other, and the sides decide the ending" },
      { src: "ww-stranger", caption: "Madame Opaline, one of nine strangers on the stairs, offers a fortune or a look at the next rooms" },
      { src: "ww-items", caption: "Things to find in the cellar: nine to wear, always on, and six to use, each with what it does and a joke", wide: true },
      { src: "ww-balance", caption: "Balance, measured by 600 bot players: half of them win after two defeats or fewer. On the right, how often each boss wins: Queen Silka 40% of her fights, King Rattlebones only 5%", wide: true },
      { src: "ww-polish", caption: "The whole game in Polish too: Professor Patchwork becomes Profesor Łatka, Whiskers is Wąsik" },
      { src: "ww-daily", caption: "The Daily Cellar: one cellar a day, the same for everybody, no upgrades and one try, with the result to share as a row of room emoji" },
      { src: "ww-phone", caption: "The whole game works on a phone: tap the board in the direction you want to go", wide: true },
    ],
  },
  bestiary: {
    note: "Captured from the live app with Playwright, using D&D 5e SRD data. Click any image to open it full size.",
    shots: [
      { src: "dnd-demo", caption: "From idea to encounter: search for a monster, read its stat block, add it to the fight and watch the difficulty change", wide: true, anim: true },
      { src: "dnd-encounter", caption: "Encounter builder: six goblins, two bugbears and an owlbear make a hard fight for four level-5 characters", wide: true },
      { src: "dnd-similar", caption: "Similar monsters: the six closest to an Owlbear by combat numbers. The Polar Bear comes first, although the model does not know the monsters’ types", wide: true },
      { src: "dnd-list", caption: "Search and filters: dragons sorted by challenge rating, with the filters kept in the URL" },
      { src: "dnd-detail", caption: "Stat block in the classic printed layout, with the illustration alongside" },
      { src: "dnd-dragon", caption: "The dark theme, for a dim table: an adult red dragon" },
      { src: "dnd-phone", caption: "All 334 monsters on a phone", tall: true },
      { src: "dnd-phone-detail", caption: "A stat block at phone width", tall: true },
    ],
  },
};

// ── Deeper write-ups for study projects (based on the project reports) ──
export type DiagramNode = { icon: string; tier: string; title: string; parts: string[] };
export type DeepDive = {
  features: { icon: string; title: string; body: string }[];
  engineering: { title: string; body: string; mine?: boolean }[];
  diagram: { nodes: DiagramNode[]; links: string[] };
  testing?: string;
  source?: string;
};

export const deepDives: Record<string, DeepDive> = {
  "dk-power-watch": {
    features: [
      { icon: "chart", title: "One answer at the top", body: "“Best time to use electricity: 21:00–24:00”: the three hours in a row that are cleanest and cheapest together, how much they save against the day’s average, and the worst time to avoid." },
      { icon: "calendar", title: "Hour by hour and 30 days back", body: "Yesterday, today and tomorrow hour by hour for CO₂, price or both, and a heat map of the last 30 days, for West or East Denmark." },
      { icon: "book", title: "Written for everyone", body: "No jargon: every number has a short note on what it means, why CO₂ and price go together, and why there is no forecast for the day after tomorrow yet." },
      { icon: "lock", title: "Honest about its accuracy", body: "Every published forecast is stored and never changed, then compared with what was measured. The page shows the result in plain numbers, and says which forecasts were published late." },
    ],
    engineering: [
      { title: "Split by time, never at random", body: "Validation on 2025, test on 2026, and a back-test that retrains every week using only what was known the evening before. A test checks that changing anything measured after 18:00 changes no feature.", mine: true },
      { title: "Beat the naive baselines", body: "Gradient boosting retrained weekly: 15.5 g/kWh mean error in DK1 and 10.8 in DK2, against 35.3 and 19.7 for “same hour two days earlier”. Two years of training data beat all years, because the power system changes so fast.", mine: true },
      { title: "Open data that changes after the fact", body: "Energinet replaces its first live figures with settlement data about a month later, so every daily run re-downloads the last 60 days, and the price series is joined across the 2025 switch to 15-minute prices.", mine: true },
      { title: "Automated end to end", body: "A GitHub Action downloads the data, retrains, forecasts and deploys the static dashboard to GitHub Pages. GitHub started the single evening job hours late, so 11 of the first 14 forecasts went online after their day had begun. The job now asks for a start every half hour, publishes at the first one after 18:00 and records the real time.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "globe", tier: "Source", title: "Energinet API", parts: ["Production and CO₂", "Forecasts and prices"] },
        { icon: "database", tier: "Data", title: "Monthly CSV files", parts: ["Last 60 days refreshed", "Every evening"] },
        { icon: "cpu", tier: "Model · scikit-learn", title: "CO₂ forecast", parts: ["Retrained daily", "Every hour of tomorrow"] },
        { icon: "monitor", tier: "Dashboard · Pages", title: "Best hours", parts: ["Tomorrow and 30 days", "Live record"] },
      ],
      links: ["download", "train", "publish"],
    },
    testing: "24 offline tests for the data store, the price series, the features (no data from after 18:00 the day before) and the forecast, run in CI on every push.",
    source: "Simplified view of the daily pipeline, from Energinet’s open data to the dashboard.",
  },
  "dk-offshore-watch": {
    features: [
      { icon: "chart", title: "One answer at the top", body: "“Crew boats stay in port above 1.46 m waves”, next to the limit from the literature, with how many boats go out on calm and on rough days." },
      { icon: "calendar", title: "Day by day and farm by farm", body: "Every day of 2025 with the boats out and the waves, and a heat map of workable days for every Danish offshore farm and month." },
      { icon: "book", title: "Explained before it is shown", body: "The question, why it matters and how it was measured come first, in plain words, with a glossary and the limitations." },
      { icon: "lock", title: "Private by design", body: "Only counts per area, vessel class and day are published: no MMSI, names or tracks, and at least 3 vessels behind every number." },
    ],
    engineering: [
      { title: "240 GB of AIS, filtered locally", body: "A year of the Danish Maritime Authority’s daily AIS files is downloaded and filtered with DuckDB to the Horns Rev area, with quoted fields and malformed lines handled, and only the needed columns kept as Parquet: 13.9 million positions of 742 vessels.", mine: true },
      { title: "A curve that fits the question", body: "share out = ceiling × logistic(wave height), fitted by maximum likelihood with one observation per vessel and day, and 95 % intervals from a bootstrap over days. The ceiling keeps the seasonal lack of work from posing as a lower wave limit.", mine: true },
      { title: "A check planned before the data", body: "The rule for “confirmed”, “contradicted” or “inconclusive” was committed before the 2024 files were analysed: 306 days, 21.2 million positions and 23 crew boats. The limit was 0.06 m higher than a year later (95 % interval −0.01 to +0.14 m), so it counts as confirmed, though a small real difference cannot be ruled out.", mine: true },
      { title: "Honest next-day test", body: "Split by time: learn on January–August, test on September–December. The simple wave curve beats “same as yesterday” by more than half and is not beaten by a logistic regression with more inputs.", mine: true },
      { title: "Privacy guard as a test", body: "A test fails if any committed data, report or website file has a column that identifies a vessel, or a published row with fewer than 3 vessels; vessel classes are published for a month only when that holds.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "globe", tier: "Sources · public", title: "AIS, waves, farms", parts: ["DMA daily AIS files", "Open-Meteo waves", "ENS register, EMODnet"] },
        { icon: "database", tier: "Local · DuckDB", title: "Visits", parts: ["13.9 M positions", "Only counts leave"] },
        { icon: "cpu", tier: "Analysis · Python", title: "Wave limit", parts: ["Curve with a ceiling", "Workable days, 18 farms"] },
        { icon: "monitor", tier: "Website · Pages", title: "Findings", parts: ["Plain-language answer", "Aggregates only"] },
      ],
      links: ["filter", "aggregate", "publish"],
    },
    testing: "76 offline tests for the AIS parser, visits, weather, the wave limit and workable days, the check on 2024, the next-day test, the farm dictionary and the privacy rules, run in CI on every push; a second workflow publishes the website.",
    source: "Simplified view of the pipeline, from public data to the published aggregates.",
  },
  brickops: {
    features: [
      { icon: "chart", title: "One dataset, every format", body: "22 projects, 6 sites, 72 risks and 12 months of equipment data, the same in the Excel workbook, the Power BI report, the deck, the status report and the website." },
      { icon: "workflow", title: "Material Flow Lab", body: "Sliders and scenarios for the moulding hall and the transport line. An animated line shows where the bottleneck sits, and the business case is recalculated as you go." },
      { icon: "lock", title: "Governance that runs every week", body: "Status rules, six stage gates, RACI, a 5×5 risk register and change requests with approval levels, plus a weekly status report and its template." },
      { icon: "layers", title: "Power Platform designs", body: "SharePoint lists, four Power Automate flows and a Power Apps risk register written in Power Fx. Designed, not deployed; the website has a working web version of the form." },
      { icon: "science", title: "AI with a person in the loop", body: "Meeting notes turn into decisions, actions and a draft status report, and a validator checks the AI draft against the project data before a person reviews it. Tried for real with a local model on four fictional meetings." },
    ],
    engineering: [
      { title: "Excel built by code, finished in Excel", body: "Python (xlsxwriter) builds the 20 sheets; Excel automation then adds PivotTables, slicers, Power Query, Scenario Manager and What-If data tables. A verifier compares the values Excel calculated with the Python results.", mine: true },
      { title: "Power BI as a project in Git", body: "A PBIP/PBIR project with a star schema, a calculated date table and 35 documented DAX measures. Opened and refreshed in Power BI Desktop, with its measures checked against the Excel totals.", mine: true },
      { title: "One calculation, two languages", body: "The capacity model and business case live in one Python module. The website uses a TypeScript port, and 13 Vitest tests check it against reference results from Python.", mine: true },
      { title: "AI drafts, scored", body: "A language model on a laptop (qwen3:8b) drafted register entries from four meeting notes, scored against answers written beforehand. It found 15 of 16 actions, but set the right due date for only 11. The validator flagged all four wrong dates; the missed action can only be found by a person. A small sample, with one run per meeting.", mine: true },
      { title: "Clean files, automatic deploy", body: "Office files are scrubbed of personal metadata before they are packaged for download. GitHub Actions lints, tests, builds and publishes the site on every push.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "database", tier: "Python", title: "Generator", parts: ["Synthetic dataset", "Calculation module"] },
        { icon: "chart", tier: "Analytics", title: "Excel + Power BI", parts: ["20-sheet workbook", "35 DAX measures"] },
        { icon: "book", tier: "Governance", title: "Reports and deck", parts: ["Weekly status report", "Steering committee deck"] },
        { icon: "monitor", tier: "Web · React", title: "Case study site", parts: ["Material Flow Lab", "Downloads"] },
      ],
      links: ["JSON + CSV", "same figures", "files to download"],
    },
    testing: "13 Vitest tests check the TypeScript calculations against Python reference results; 16 tests cover the validator of the AI drafts; a workbook verifier checks Excel's calculated values and its pivots, slicers, scenarios and Power Query.",
    source: "Simplified view of how one dataset feeds every deliverable.",
  },
  "sql-reliability-lab": {
    features: [
      { icon: "cpu", title: "Four failures under load", body: "A killed server, a dropped table, random bytes on the disk and a server that is gone with its disks. Orders keep coming in all the time." },
      { icon: "chart", title: "Counted, not estimated", body: "Every order confirmed to the client is looked for in the recovered database. Downtime is the longest gap between two confirmed orders." },
      { icon: "database", title: "Backups that are restored", body: "Full, differential and log backups are restored on a second server, and 700,500 rows are compared by checksum." },
      { icon: "calendar", title: "A public record", body: "The workflow runs every night on GitHub Actions and publishes each result. A drill that fails or does not finish is shown as failed." },
    ],
    engineering: [
      { title: "Back to just before the mistake", body: "The DROP TABLE is located in the transaction log with fn_dblog. The tail of the log is saved, and the restore stops right before that log record (STOPBEFOREMARK), so every order confirmed before it is kept." },
      { title: "One 8 KB page, with the shop open", body: "A failed checksum leads to suspect_pages, which names the damaged page. Only that page is restored from the backups, while the rest of the database stays online and takes orders." },
      { title: "A restore order from the files alone", body: "When a server is lost, its backup history is lost too. The lab reads the header of every backup file and works out the chain from the log sequence numbers. A missing log backup is an error, not a shorter restore." },
      { title: "Recovery without inside knowledge", body: "The repair script knows what kind of failure it handles, but not the details. It has to find the damaged page, the moment of the mistake and the right files by itself." },
    ],
    diagram: {
      nodes: [
        { icon: "users", tier: "Client · Python", title: "Orders", parts: ["Non-stop orders", "Notes every confirmation"] },
        { icon: "database", tier: "Primary · Docker", title: "SQL Server 2025", parts: ["The shop database", "Broken by the drills"] },
        { icon: "layers", tier: "Backup store", title: "Backup files", parts: ["Full, differential, log", "Log every 6 seconds"] },
        { icon: "database", tier: "Standby · Docker", title: "Second server", parts: ["Restore tests", "Takes over the shop"] },
      ],
      links: ["orders", "back up", "restore"],
    },
    testing: "17 unit tests cover the restore order, the measurements, the replay and the published results, and need no server. After every drill DBCC CHECKDB has to be clean, and every order has to add up to its lines.",
    source: "Simplified view of the lab. GitHub Actions runs each drill on its own machine and publishes the results page.",
  },
  "query-clinic": {
    features: [
      { icon: "database", title: "Twenty checks", body: "Dangerous statements, wrong results, slow filters and code that is hard to read, sorted by how soon they need fixing." },
      { icon: "refresh", title: "Fixes you see first", body: "The old and the new lines are shown before anything changes. Undo brings the old query back." },
      { icon: "lock", title: "Nothing is sent", body: "No server and no analytics. A browser test watches the network while a query is checked, and fails if anything goes out." },
      { icon: "workflow", title: "A check for AI answers", body: "Paste the answer of a chat, and the page lists what was solved, what is still there and what got lost." },
    ],
    engineering: [
      { title: "A real parser in the browser", body: "ScriptDom read all 40 sample scripts. The two JavaScript parsers that were tried read 31 and 16. So the page brings .NET along, 2.7 MB in total on a first visit." },
      { title: "Fixes that keep the meaning", body: "YEAR(d) = 2025 AND MONTH(d) = 3 becomes one date range that an index can use. When a fix rests on an assumption, such as the type of a column, that is written next to it." },
      { title: "Measured, not promised", body: "A small program runs ten of the checks on SQL Server 2025 before and after the fix, seven times each. A cursor that saved each of 20,000 changes on its own took 21.3 seconds, and one UPDATE 0.3. In a single transaction the gain was only 2.2 times, and that is in the table too." },
      { title: "Hidden values that still make sense", body: "Texts, dates and longer numbers can be replaced before a query goes to a chat. The same value always gets the same replacement, and dates keep their order." },
      { title: "An optional model, with its score", body: "The 840 MB model is downloaded only after a click and runs on the graphics card. It described 38 of 50 short scripts correctly, but only 1 of 5 longer ones. Every answer and verdict is in the repository. They replace a first count that was too lenient." },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Browser · React", title: "Editor", parts: ["Paste a query", "Problems underlined"] },
        { icon: "code", tier: "WebAssembly · C#", title: "ScriptDom", parts: ["Microsoft’s parser", "Text to syntax tree"] },
        { icon: "layers", tier: "WebAssembly · C#", title: "20 rules", parts: ["Find and explain", "Write the fix"] },
        { icon: "chart", tier: "Browser · React", title: "Diagnosis", parts: ["Score and reasons", "Prompt and answer check"] },
      ],
      links: ["text", "tree", "findings"],
    },
    testing: "224 xUnit tests cover every rule, every fix, the comparison of two queries and the saved answers of the model trial. 28 Playwright runs use the finished page at desktop and phone size, including accessibility checks in both themes.",
    source: "Simplified view: everything here runs in the visitor’s browser.",
  },
  "dinner-not-found": {
    features: [
      { icon: "utensils", title: "Search by what you have", body: "Dishes that use more of your food and need less shopping come first. Salt, pepper, oil and water are always counted as yours." },
      { icon: "globe", title: "English and Polish", body: "The page, the names of 640 ingredients and the saved wild cards are in both languages. A list or a whole sentence works too, with word endings and “no onions”." },
      { icon: "dice", title: "A wild card", body: "One dish that is not in the book. The AI works in your own browser, and safe cooking temperatures come from the FDA, never from the AI." },
      { icon: "lock", title: "Nothing leaves your browser", body: "No server and no account. Your last fridge is remembered only on your device, and “Forget it” deletes it." },
      { icon: "refresh", title: "An error page that helps", body: "When nothing matches, it looks for one to three things that would open a dish, and adds them with one click." },
      { icon: "book", title: "Every recipe has a source", body: "Each one links to its original page and licence. Most come from the Wikibooks Cookbook." },
    ],
    engineering: [
      { title: "A trial before the page", body: "The sentences and their correct answers were written before the first run. On 30 new ones the dictionary found 91 of 97 ingredients and added nothing wrong, but six words were missing, so the result was 24 of 30." },
      { title: "A program that checks the AI", body: "Every dish must use each ingredient, take nothing from outside the fridge, have amounts like those in real recipes, and cook raw meat, fish and eggs. The check caught all 32 planted mistakes. Reading the 25 dishes it passed still showed two bad ones, such as barley that would stay hard." },
      { title: "A translator that mixed up its spoons", body: "Chrome can translate a recipe into Polish, but “2 tsp salt” came back as two tablespoons: 39 of 208 teaspoon lines were wrong. Now the page writes units out in full first, then compares numbers and units with the original. A line that does not match stays in English." },
      { title: "Cleaning recipes written by hand", body: "Templates inside templates, ingredients without links, and dishes where everything is “optional”. A test fails when wiki markup is left in any of the 4,078 recipes." },
      { title: "A small index, loaded once", body: "The search index is about 130 kB compressed. The text of a recipe is downloaded only when it is opened, in files of 60 recipes." },
      { title: "Honest about missing things", body: "In 609 of 35,130 ingredient lines the program found nothing it knows. Such a line counts as missing, unless the recipe calls it optional. The page also says that it is not safe for allergies." },
    ],
    diagram: {
      nodes: [
        { icon: "book", tier: "Open data", title: "Recipes", parts: ["Wikibooks Cookbook", "Public Domain Recipes"] },
        { icon: "workflow", tier: "Python · TypeScript", title: "Preparation", parts: ["Clean the markup", "One name per ingredient"] },
        { icon: "layers", tier: "Static files", title: "Index", parts: ["4,078 recipes", "783 ingredients"] },
        { icon: "monitor", tier: "Browser · React", title: "The page", parts: ["Read the sentence", "Search and advise"] },
      ],
      links: ["pages", "data", "download"],
    },
    testing: "36 tests run on the real recipes: what the parser reads, what the search finds, the advice on the error page, the check of the wild card, the Polish texts, the amounts in a translated recipe, what is remembered between visits, and that no recipe has lost its steps or its source. GitHub Actions runs them before every deployment.",
    source: "Simplified view. The recipes and the saved cards are prepared once, ahead of time. The search runs in the visitor’s browser.",
  },
  "so-whats-the-plan": {
    features: [
      { icon: "users", title: "A date, friends or children", body: "The company changes the plan: no burger chain on a date, no bar with children, and a pool only in the hours when families may swim." },
      { icon: "globe", title: "A map with a sun in it", body: "The height and direction of the sun are calculated for the chosen minute, and every house throws its own shadow." },
      { icon: "refresh", title: "Change what you don’t like", body: "Swap one stop or ask for another plan. The times, the walks and the route are worked out again." },
      { icon: "route", title: "Share it as a link", body: "The link holds the plan itself, so whoever opens it sees the same stops at the same times." },
    ],
    engineering: [
      { title: "Tested in four rounds", body: "Each round had twelve made-up outings, such as a date on a Wednesday evening, written down before the program saw them. To pass, at least 10 of the 12 plans had to be good. The first two rounds failed with 7 and 8, so I improved the data and the rules, and the next two passed with 10 each. An AI assistant judged the plans, so the test is not independent." },
      { title: "A language model with a checker", body: "A model on my own computer read 173 descriptions: can you sit down, what kind of food, is it good for children. It has to quote the words it relies on, and a program checks that they are there. The site itself never calls a model." },
      { title: "The place’s own website wins", body: "The map and the guide both had an art hall’s late evening on the wrong day. Hours checked at the source now beat both, and the page shows the date of the check." },
      { title: "Honest shadows", body: "The map knows the height of about 1,800 of 6,000 houses. The others are drawn four floors high, and the page says so." },
    ],
    diagram: {
      nodes: [
        { icon: "globe", tier: "Open data", title: "The city", parts: ["OpenStreetMap", "Wikivoyage"] },
        { icon: "science", tier: "Local model · checks", title: "Facts", parts: ["173 descriptions", "54 places with checked hours"] },
        { icon: "layers", tier: "One static file", title: "City centre", parts: ["362 places", "Streets and walks"] },
        { icon: "monitor", tier: "Browser · TypeScript", title: "The page", parts: ["Planner", "Map, sun and shadows"] },
      ],
      links: ["read", "build", "download"],
    },
    testing: "35 tests cover the planner, the opening hours, the streets, the sun and the links. One of them makes 336 plans, for every company, budget and weekday in winter and in summer, and checks that every stop is open for the whole visit and at most 15 minutes’ walk from the last one.",
    source: "Simplified view. “Open” means open according to the project’s data: look at a place’s website before you go.",
  },
  "brickops-handbook": {
    features: [
      { icon: "users", title: "A guide per reader", body: "Project teams, the project management office and developers each get their own section, organised by what they need to do." },
      { icon: "book", title: "One source per page", body: "Governance rules and Power Platform designs are published from the files that define them. An icon on each page opens its source on GitHub." },
      { icon: "database", title: "Reference from the model", body: "35 DAX measures, 11 tables, 15 relationships and five report pages, read from the Power BI project at every build." },
      { icon: "workflow", title: "Lineage both ways", body: "From a measure to its columns and report pages, and from a column or a chart back to the measures behind it." },
    ],
    engineering: [
      { title: "Generated during the build", body: "MkDocs hooks add the published and generated pages in memory. Nothing generated is committed, so it cannot become outdated.", mine: true },
      { title: "Sources checked against each other", body: "The build compares the semantic model, the report, the CSV files and the KPI dictionary. If a definition, a column or a link does not match, the build stops.", mine: true },
      { title: "Two Markdown dialects", body: "The documents are written for GitHub. A small converter adjusts lists, links and diagram colours, so the same file reads well in both places.", mine: true },
      { title: "No outside requests", body: "Fonts and the diagram library are served from the site itself, so reading it does not contact other services.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "book", tier: "Sources", title: "Repository", parts: ["Guides in Markdown", "Power BI project"] },
        { icon: "code", tier: "Python", title: "Page generator", parts: ["Converter", "Reference and checks"] },
        { icon: "layers", tier: "Build", title: "MkDocs Material", parts: ["Search and navigation", "Strict mode"] },
        { icon: "globe", tier: "Publish", title: "Handbook", parts: ["GitHub Pages"] },
      ],
      links: ["read", "pages", "deploy"],
    },
    testing: "17 pytest tests cover the converter, the generator and the checks. The deploy workflow runs them before the strict build.",
    source: "Simplified view of how the handbook is built.",
  },
  rebite: {
    features: [
      { icon: "utensils", title: "Logged in seconds", body: "Meal, restaurant, stars and a verdict; photo, platform, date and price are optional. Restaurants and dishes you’ve ordered before are suggested as you type." },
      { icon: "refresh", title: "Remembers what you thought", body: "Type a dish you’ve had before and your last rating, verdict and note appear before you rate it again, so you know what to change." },
      { icon: "globe", title: "Order again", body: "Restaurant pages split dishes into order again, maybe and skip, with a link back to Wolt or Uber Eats. On Android, sharing a restaurant from the delivery app starts a new entry." },
      { icon: "monitor", title: "An app on the phone", body: "Installable on Android and iPhone, opens instantly and can be browsed offline, light and dark themes, and the chef’s reactions stand still with Reduce motion." },
    ],
    engineering: [
      { title: "Security in the database", body: "Every meal and photo belongs to one user, and Postgres Row Level Security enforces it, so the public key in the browser can’t read anyone else’s diary. Eight tests run the real migrations in Postgres and try to read, change, delete and plant another user’s meals and photos. Photos are shrunk to 1280 px in the browser, kept in a private bucket and served through short-lived signed URLs.", mine: true },
      { title: "Passwordless sign-in that works on iPhone", body: "Supabase emails a sign-in link and a one-time code. A home-screen app on iPhone has its own storage apart from Safari, where the link would open, so the code typed into the app signs in the app itself.", mine: true },
      { title: "One interface, two stores", body: "The screens talk to a small MealStore interface with a Supabase implementation and a localStorage one, so the same screens run as a public demo without an account. The latest list is also kept on the device, so the app opens instantly and works offline for reading.", mine: true },
      { title: "Tested and deployed on every push", body: "38 Vitest tests cover formatting, dish grouping, both stores, links shared from delivery apps and the privacy of each diary. Vercel builds and deploys every push to main.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Phone · PWA", title: "ReBite", parts: ["React + TypeScript", "Diary cached on the device"] },
        { icon: "lock", tier: "Supabase", title: "Auth", parts: ["Email link or code", "No passwords"] },
        { icon: "database", tier: "Supabase", title: "Postgres", parts: ["Meals table", "Row Level Security"] },
        { icon: "layers", tier: "Supabase", title: "Storage", parts: ["Private photo bucket", "Signed URLs"] },
      ],
      links: ["sign in", "read and write", "photos"],
    },
    testing: "38 tests with Vitest: formatting, dish grouping, both stores, parsing of shared links, and the data isolation rules, run against the real migrations in Postgres. They test the rules in the repository, not the hosted service.",
    source: "Simplified view of the app and its Supabase backend. The app itself is hosted on Vercel.",
  },
  slava: {
    features: [
      { icon: "paw", title: "Cows instead of gold mines", body: "The herd finds the best grass by itself, eats, walks home and gives milk. Whoever loses the cows loses the war." },
      { icon: "users", title: "People, not units", body: "Eight trades and sixteen specialists: herbalists heal, priests call lightning, witches curse. A promoted person keeps their name and face, and a falcon, a wolf or a dog can go with them." },
      { icon: "book", title: "A campaign with a decision", body: "Eight missions, each with goals of its own, told by eight heroes. What you do with the amber in the middle changes the last three." },
      { icon: "cpu", title: "Computer villages that play fair", body: "They keep cows and bees, lay roads, build, promote people and go to war at the same prices as you. One advantage is left: they see through the fog." },
      { icon: "network", title: "Up to four in one network", body: "A network game in one local network, together or against each other, with computers on the free places. In the computer version only." },
      { icon: "globe", title: "One link to play", body: "The campaign, scenarios, skirmishes, sounds and saved games also work on a web page. The whole game is in English and Polish." },
    ],
    engineering: [
      { title: "The whole game in one step function", body: "The world moves 30 steps a second and needs no window. That is why tests can play whole wars, a saved game goes on exactly like the original, and several computers can count the same world. Light, weather and smoke only read it: a test plays the same war with and without them and compares both worlds.", mine: true },
      { title: "A network game that repairs itself", body: "Only orders travel between the computers, and every one counts the whole war. Once a second they compare a fingerprint of the world, and one that is out of step takes over a snapshot. A test puts a player out of step on purpose, and the game goes on.", mine: true },
      { title: "From 20 to 51 frames a second", body: "In the browser every frame waited for the graphics card. Measuring found one question of the engine that took 9.5 of the 11.8 ms, and the page now remembers the answer. On one map the bridges needed 2,957 drawing commands; cut into short parts they need 159.", mine: true },
      { title: "Can every mission be won?", body: "Two scripted players answer that: one follows the goals, the other does nothing. In missions 4 to 8 the first won 48 of 48 games and the second 0 of 10, so the missions can be won, but not by waiting.", mine: true },
      { title: "People like paper dolls", body: "Finished frames for 24 trades and 80 characters would take thousands of pictures. Instead a person is about 21 painted pieces, placed anew in every frame with shared poses, so all people together take 19 MB.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "users", tier: "Who plays", title: "Players", parts: ["You", "Computer villages", "Friends in the network"] },
        { icon: "network", tier: "What travels", title: "Commands", parts: ["The same for people and computers", "Ten turns a second in the network"] },
        { icon: "cpu", tier: "Rules · GDScript", title: "World", parts: ["30 steps a second, no window", "Missions as data", "A snapshot saves and repairs"] },
        { icon: "monitor", tier: "Godot 4 · shaders", title: "Picture", parts: ["Painted ground and people", "Browser and computer"] },
      ],
      links: ["clicks", "same rules", "read only"],
    },
    testing: "333 automated tests play the game without a window: walking, milk and honey, fights, the campaign, saved games and the network game. The browser version was tried in Chrome on Windows, and the network game with several windows on one computer.",
    source: "Simplified view of how the game is built.",
  },
  "witch-and-whiskers": {
    features: [
      { icon: "layers", title: "A cellar that is never the same", body: "Every attempt builds nine floors from 22 themed rooms, each with its own monsters and tricks: lightning every fourth turn, clocks that stop time, a cave lit only by the candles you light." },
      { icon: "paw", title: "A cat with a mind of his own, and a dog", body: "Whiskers hunts, naps, gets scared and sulks; throw Catnip and he knocks monsters into lava, water or jam, and his nine lives bring the Little Witch home. Daffy, a lost mutt, moves into the kitchen once you find his bone and sometimes runs down to help." },
      { icon: "dice", title: "Bosses, strangers and four endings", body: "Seven bosses talk back, from King Jellybelly to Baron Von Wardrobe, keeper of every lost sock, and a very vain mirror blocks the way down; nine strangers on the stairs offer deals. Charms or hexes decide whether Grimble ends up at the family table, back in his jar or as Keeper of the Cellar, and a whole Grimoire unlocks a secret ending." },
      { icon: "calendar", title: "The Daily Cellar", body: "One cellar a day, the same for everybody: no upgrades, one try, and the result shared as a row of room emoji." },
      { icon: "science", title: "Charms and hexes", body: "The broom, Flame, Swap and Catnip each have a gentle charm side that protects and a mighty hex side that destroys. After every floor you pick one of three cards, and picking a side closes the other." },
      { icon: "tag", title: "Fifteen things to find", body: "Nine to wear, like duck boots for walking on water or a tin opener that goes straight through a crab’s pot, and six to use, from a love letter that wins a monster over to a feather duster that sweeps everybody away." },
      { icon: "globe", title: "English or Polish", body: "One button switches the whole game, story and jokes included, between English and Polish, where Baron Von Wardrobe becomes Baron Szafiński; it starts in Polish when the browser is set to Polish." },
      { icon: "monitor", title: "Easy to pick up", body: "Turn-based, so nothing moves while you think. Everything on the board explains itself, new things get a tip, it plays on a phone and saves after every move." },
    ],
    engineering: [
      { title: "Rules apart from the drawing", body: "The engine file holds only the rules and runs in the browser and in Node. Every event goes through one function, and all texts live in the UI layer, so the rules can be tested and played by a bot without a screen.", mine: true },
      { title: "Seeded, checked generation", body: "The route and every floor come from the attempt’s seed, so the same seed gives the same game. The Daily Cellar seeds from the date, so everybody plays the same cellar without a server. A test builds 400 routes and checks that rooms don’t repeat, bosses sit on the right floors and every monster, jar and staircase can be reached.", mine: true },
      { title: "Balance by bot", body: "A bot plays 150 players’ worth of attempts in under twenty seconds. The target: half of them win after three defeats or fewer, hard enough to need the cat’s lives and never stuck. In the latest chart, from 600 players, it is two. The bot also counts how often each boss wins, and shows that the seven are still uneven.", mine: true },
      { title: "A pixel-art pipeline in Python", body: "Python and Pillow cut AI-generated sprite sheets into clean 32 and 48 px sprites with a 20-colour palette, draw Grimble, Professor Patchwork and the classic monsters in code, and pack everything into one atlas and one HTML file. Saves are upgraded step by step, so progress is never lost.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "code", tier: "Rules · JavaScript", title: "engine.js", parts: ["Seeded rooms and floors", "Runs in Node too"] },
        { icon: "monitor", tier: "Browser", title: "src/ui", parts: ["Canvas drawing", "Texts, sound, saves"] },
        { icon: "layers", tier: "Build · Python", title: "Tools", parts: ["Sprite atlas", "One HTML file"] },
        { icon: "globe", tier: "Hosting", title: "GitHub Pages", parts: ["Published on every push", "v1.3.0 release"] },
      ],
      links: ["events", "packed", "deployed"],
    },
    testing: "67 browser tests play the finished game in Chrome: every boss and every stranger in both languages, spells, items, the four endings, the phone layout and saving in the middle of a turn. Together with the route checker they have to pass before GitHub publishes the game.",
    source: "Simplified view of how the game is built and published.",
  },
  bestiary: {
    features: [
      { icon: "globe", title: "Instant search and filters", body: "Search by name and filter by creature type, size and challenge rating, with sorting; 334 monsters filter as you type." },
      { icon: "book", title: "Classic stat blocks", body: "Abilities, traits, actions and spellcasting laid out like the printed stat block, with the illustration alongside." },
      { icon: "users", title: "Encounter builder", body: "Set up a party of mixed levels, add monsters from search or any stat block, and see XP and difficulty from easy to deadly." },
      { icon: "monitor", title: "Anywhere at the table", body: "Responsive down to phone width, light and dark themes, and every view shareable as a link." },
    ],
    engineering: [
      { title: "Data at build time, not run time", body: "A Node script fetches the monsters from the D&D 5e API once, normalises them into a compact typed shape and commits one static JSON file (about 80 KB gzipped). The app makes one request instead of hundreds, and builds and tests never depend on the API being online.", mine: true },
      { title: "The URL is the state", body: "Search, filters, sort order and the whole encounter are encoded in the URL with hash routing, so any view survives a reload, works on GitHub Pages and can be sent to the rest of the group. The encounter is also remembered between visits.", mine: true },
      { title: "Game rules as tested code", body: "XP budgets, the monster-count multiplier and party thresholds from the 2014 Dungeon Master’s Guide are pure TypeScript functions with their own unit tests, separate from the UI.", mine: true },
      { title: "Similar monsters, checked", body: "k-nearest neighbours on 11 scaled numbers, such as hit points, armor class and the six abilities. As a check, the neighbours predict a challenge rating the model never sees with a mean error of 1.16, against 3.90 for always guessing the median. Hit points alone do slightly better (1.03), and the README says so.", mine: true },
      { title: "Quality gates on every push", body: "GitHub Actions runs oxlint, a Prettier check, 98 Vitest and React Testing Library tests and a type-checked build on every push and pull request, then deploys main to GitHub Pages. README screenshots and the demo GIF are generated with Playwright.", mine: true },
    ],
    diagram: {
      nodes: [
        { icon: "globe", tier: "Source", title: "D&D 5e API", parts: ["334 SRD monsters", "REST, JSON"] },
        { icon: "code", tier: "Build · Node", title: "Data script", parts: ["Fetch once", "Normalise and type"] },
        { icon: "database", tier: "Data", title: "Static JSON", parts: ["Committed to the repo", "~80 KB gzipped"] },
        { icon: "monitor", tier: "App · React + TS", title: "Bestiary", parts: ["Search and filters", "Stat blocks, similar monsters", "Encounter builder"] },
      ],
      links: ["fetch", "write", "load"],
    },
    testing: "98 automated tests (Vitest and React Testing Library) for the data helpers, encounter rules, similar monsters and pages, run in CI on every push.",
    source: "Simplified view of how the data flows, from the public API to the deployed app.",
  },
  "ml-coursework": {
    source: "Workflow shared by the six notebooks; the full code and outputs are on GitHub.",
    features: [
      { icon: "chart", title: "EV car prices", body: "Regression from a hand-written normal equation to OLS, Ridge, Lasso and Elastic Net, plus kNN for cheap versus expensive cars." },
      { icon: "users", title: "Candidate Test 2022, part 1", body: "Descriptive analysis of Danish election candidates, then Decision Tree, Random Forest and Gradient Boosting to predict the party from the answers." },
      { icon: "science", title: "Mushroom classification", body: "Logistic Regression with train, validation and test sets, precision–recall and ROC curves, and leave-one-out cross-validation." },
      { icon: "globe", title: "Exoplanet detection", body: "Kepler data cleaned for missing values, outliers, correlated and almost constant features, then Logistic Regression and SVM." },
      { icon: "book", title: "Sentiment analysis", body: "Movie reviews as a 10,000-word bag of words and a dense neural network in TensorFlow and Keras." },
      { icon: "network", title: "Candidate Test 2022, part 2", body: "PCA to find political dimensions, then k-means, hierarchical clustering and DBSCAN to group the candidates." },
    ],
    engineering: [
      { title: "A metric for the problem", body: "For mushrooms, missing a poisonous one is the costly mistake, so the model was judged on recall (0.99) and not on accuracy alone." },
      { title: "Honest validation", body: "Separate train, validation and test sets, cross-validation and a check of the gap between train and test scores to spot overfitting: Gradient Boosting scored 96% on train but 86% on test." },
      { title: "Preparation before modelling", body: "Missing values, outliers found with the IQR rule, strongly correlated and almost constant features removed, and scaling before models that depend on distances or coefficient size." },
      { title: "Structure without labels", body: "The first principal component alone explains 46% of the variance in the candidates’ answers; the elbow method pointed to five clusters, compared with hierarchical clustering and DBSCAN." },
    ],
    testing: "Every model is scored on data it has not seen: hold-out test sets, validation sets for tuning and cross-validation.",
    diagram: {
      nodes: [
        { icon: "database", tier: "Data", title: "Datasets", parts: ["Tables and text", "Course and open data"] },
        { icon: "refresh", tier: "Prepare", title: "Preparation", parts: ["Cleaning and encoding", "Scaling and features"] },
        { icon: "science", tier: "Model", title: "Models", parts: ["Regression, trees, SVM", "Neural network, clustering"] },
        { icon: "chart", tier: "Evaluate", title: "Evaluation", parts: ["Train, validation, test", "Metrics and charts"] },
      ],
      links: ["Clean", "Train", "Score"],
    },
  },
  plantify: {
    source: "Simplified view of the delivered system, based on the project report.",
    features: [
      { icon: "plant", title: "Smart pot", body: "A 3D-printed pot with sensors for temperature, air humidity, soil moisture and light, an ultrasonic water-level sensor and a pump." },
      { icon: "monitor", title: "Live dashboard", body: "Current readings around an animated pot, the plant's optimal values, water level and a soil-humidity history chart, in Celsius or Fahrenheit." },
      { icon: "refresh", title: "ML-driven watering", body: "Once a day a model predicts how long to run the pump from recent readings, and the backend sends the command to the pot." },
      { icon: "science", title: "Plant recommendations", body: "A second model suggests plants that suit the same light, watering and climate conditions." },
      { icon: "lock", title: "Easy, secure setup", body: "On first boot the pot hosts its own Wi-Fi setup page; users sign in with JWT-based authentication." },
    ],
    engineering: [
      { title: "One set of topics per pot", body: "The firmware builds JSON payloads that include the device's MAC address and publishes them on topics derived from it, one for sensor data and one for commands, so the backend always knows which plant a reading belongs to. Failed publishes reconnect and retry.", mine: true },
      { title: "Database around the pot", body: "Users, plants, sensor readings and waterings in PostgreSQL, with the plant's MAC address linking every reading and watering to its plant; managed with Entity Framework Core migrations.", mine: true },
      { title: "Closing the loop in the backend", body: "The business tier listens for sensor messages, turns them into readings stored through the data tier, and publishes timed pump commands back to the pot.", mine: true },
      { title: "Typed contracts between tiers", body: "The business tier, data tier and ML service talk over gRPC with Protocol Buffers, so every request and response is strongly typed." },
      { title: "Firmware in layers", body: "Each hardware part has its own C driver; Wi-Fi and MQTT are built on top of a buffered UART layer, and the main loop coordinates readings, publishing and the pump." },
    ],
    diagram: {
      nodes: [
        { icon: "cpu", tier: "IoT · C", title: "Smart pot", parts: ["Sensor drivers", "Wi-Fi + MQTT client", "Pump control"] },
        { icon: "server", tier: "Business · C#", title: ".NET business tier", parts: ["REST API for React", "MQTT service", "Daily watering job"] },
        { icon: "database", tier: "Data · C#", title: "Data tier", parts: ["Repositories", "EF Core + PostgreSQL"] },
        { icon: "science", tier: "ML · Python", title: "ML API", parts: ["Pump-time model", "Plant recommender"] },
      ],
      links: ["MQTT", "gRPC", "gRPC"],
    },
  },
  viacalendar: {
    features: [
      { icon: "calendar", title: "Event management", body: "Create, edit and delete events end to end, through every tier of the system." },
      { icon: "layers", title: "Calendar views", body: "Day, week, month and agenda views built on a third-party scheduler component, used under a student licence." },
      { icon: "tag", title: "Tags and recurring events", body: "Events carry tags, and the data model supports recurrence by day, month or year." },
      { icon: "lock", title: "Private by design", body: "Signed-in users only reach their own data; unauthenticated requests cannot read or change other users' events." },
    ],
    engineering: [
      { title: "One contract, two languages", body: "A Protocol Buffers file defines the messages plus enums for handler and action types, so the C# and Java sides share one typed contract." },
      { title: "Pluggable request routing", body: "A single gRPC entry point on the Java server reads the handler type and routes each request to a domain handler. Handlers share one interface and are injected by Spring, so a new domain doesn't touch the routing code.", mine: true },
      { title: "Persistence handler with a cache", body: "In the C# Web API, a persistence handler decides whether to answer from an in-memory cache or call the Java server over gRPC, keeping business logic separate from data access." },
      { title: "Layered security", body: "The browser only talks to the Web API; internal traffic is binary gRPC with a strict schema; API contracts, domain models and persistence models are kept apart. The database is normalised to 3NF." },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Presentation · C#", title: "Blazor client", parts: ["Calendar UI", "Scheduler views"] },
        { icon: "server", tier: "Application · C#", title: ".NET Web API", parts: ["REST controllers", "Services", "Persistence handler + cache"] },
        { icon: "network", tier: "Data · Java", title: "Spring Boot server", parts: ["gRPC main handler", "Domain handlers", "JPA repositories"] },
        { icon: "database", tier: "Storage", title: "PostgreSQL", parts: ["3NF schema"] },
      ],
      links: ["REST", "gRPC", "JPA"],
    },
    testing: "Unit tests per method, integration tests over gRPC and REST, manual system tests against the use cases, and security tests for authentication and input validation.",
  },
  sep2: {
    features: [
      { icon: "hotel", title: "Room bookings", body: "Book family, king-size or small rooms for a date range, with the price shown before reserving." },
      { icon: "utensils", title: "Dining reservations", body: "Reserve, move or cancel a table in the hotel restaurant." },
      { icon: "users", title: "Three roles", body: "Separate menus for customers, employees and managers, from personal reservations up to staff and price management." },
      { icon: "refresh", title: "Live updates", body: "When one client changes data, every connected client sees the change without reloading." },
    ],
    engineering: [
      { title: "Socket server with the Observer pattern", body: "Request handlers fire change events through an EventManager; the main socket handler listens and pushes updates to every connected client." },
      { title: "Readers–writers concurrency", body: "Many clients hit the server at once, so shared data is guarded with a readers–writers lock using a 'favour readers' strategy." },
      { title: "MVVM with a client-side proxy", body: "JavaFX views bind to view models; a ClientData proxy keeps the server's data on the client to cut unnecessary network requests." },
      { title: "Clean data access", body: "DAO classes and an adapter over the PostgreSQL driver keep SQL out of the business logic; a singleton logger writes all activity to one Markdown log." },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Client · Java", title: "JavaFX app", parts: ["MVVM views", "ClientData proxy", "Customer / employee / manager"] },
        { icon: "server", tier: "Server · Java", title: "Socket server", parts: ["Request handlers", "EventManager (Observer)", "Readers–writers lock"] },
        { icon: "database", tier: "Storage", title: "PostgreSQL", parts: ["Normalised schema", "DAO + adapter"] },
      ],
      links: ["Sockets", "JDBC"],
    },
    testing: "JUnit tests plus manual tests of every use case; all tested use cases worked as intended.",
  },
  sep1: {
    features: [
      { icon: "paw", title: "Pet registry", body: "Record animals for the shop and the kennel, with species-specific details, price and notes." },
      { icon: "users", title: "Customers and sales", body: "Keep customer records and register sales, with an optional discount on the final price." },
      { icon: "calendar", title: "Kennel bookings", body: "Book kennel stays by date, track capacity and price per day, and update or cancel bookings." },
      { icon: "globe", title: "Customer website", body: "A public site with the pet catalogue, kennel availability by day, staff and contact details." },
    ],
    engineering: [
      { title: "Desktop app to website via XML", body: "Staff publish or remove pets in the Java app, which exports XML; the website reads it with JavaScript and Ajax, so the online catalogue stays in sync without a server." },
      { title: "Object-oriented domain model", body: "Ten domain classes cover pets, customers, sales and kennel bookings, with business logic kept separate from the FXML views." },
      { title: "File-based persistence", body: "Data is stored in files; the report lists moving to a database as the next step." },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Desktop · Java", title: "JavaFX app", parts: ["FXML views", "Domain model", "Shop, kennel, sales"] },
        { icon: "book", tier: "Data", title: "Files + XML", parts: ["File persistence", "XML export"] },
        { icon: "globe", tier: "Web", title: "Customer website", parts: ["HTML, CSS, JavaScript", "jQuery + Ajax"] },
      ],
      links: ["Save", "Ajax"],
    },
  },
  "self-service": {
    source: "Conceptual view only; internal names, data and configuration are omitted.",
    features: [
      { icon: "users", title: "Self-service onboarding", body: "People pick the solutions they need; the matching roles, team memberships and app shares are granted by automation instead of by hand." },
      { icon: "lock", title: "Access overview", body: "Owners see who has access to their solutions and can remove access that is no longer needed." },
      { icon: "layers", title: "Onboarding profiles", body: "Administrators onboard newcomers from reusable profiles that bundle environments, apps and external resources, with a welcome email." },
      { icon: "refresh", title: "Guided offboarding", body: "Before someone leaves, the app discovers what they own across apps, flows, data connections and connectors, then hands ownership over in a final, explicit step." },
    ],
    engineering: [
      { title: "A code app on a low-code platform", body: "A React and TypeScript app (Tailwind, shadcn/ui, TanStack Query) runs inside the Power Platform, with one data hook per source so pages stay thin." },
      { title: "Discovery separated from change", body: "I redesigned offboarding so discovery is read-only and reviewable, with deduplication and dependency mapping, and ownership changes happen only in a dedicated final step." },
      { title: "Configuration over code", body: "Onboarding profiles and their items live in Dataverse with a many-to-many relationship, so a new profile is data, not a deployment." },
      { title: "Privileged work runs server-side", body: "Granting and removing access, sharing and notifications run in automation flows, not in the browser; visibility is role-based, with administrators seeing everything and owners only their own solutions." },
    ],
    diagram: {
      nodes: [
        { icon: "monitor", tier: "Client · TypeScript", title: "React code app", parts: ["Onboarding and access pages", "Admin on- and offboarding"] },
        { icon: "database", tier: "Data", title: "Dataverse", parts: ["Configuration and profiles", "Requests and decisions"] },
        { icon: "workflow", tier: "Automation", title: "Automation flows", parts: ["Grant and remove access", "Ownership discovery", "Notifications"] },
        { icon: "server", tier: "Platform", title: "Admin and directory services", parts: ["Environments and roles", "Users and teams"] },
      ],
      links: ["Connector", "Trigger", "Admin APIs"],
    },
  },
  "self-service-docs": {
    source: "Conceptual view only; internal names, data and configuration are omitted.",
    features: [
      { icon: "users", title: "User guide", body: "Step-by-step walkthroughs of onboarding, access requests, access management and troubleshooting, written for non-technical users." },
      { icon: "layers", title: "Back-office guide", body: "How administrators configure solutions, artifacts, guidance texts and onboarding profiles." },
      { icon: "code", title: "Technical guide", body: "Architecture, security and permissions, connections, and how the code app's routing, pages and data hooks are built." },
    ],
    engineering: [
      { title: "Organised by reader and task", body: "Three audiences get three sections, each structured around what that reader is trying to get done rather than around the system's internals." },
      { title: "Documentation as code", body: "Markdown lives in Git next to the work it describes, is reviewed like code, and is built with MkDocs Material." },
      { title: "Automated publishing", body: "A CI pipeline builds and publishes the site on every change; Python dependencies are vendored so builds work inside a restricted network." },
    ],
    diagram: {
      nodes: [
        { icon: "book", tier: "Source", title: "Markdown in Git", parts: ["User, back-office and technical guides"] },
        { icon: "code", tier: "Build", title: "MkDocs Material", parts: ["Navigation and search", "Vendored dependencies"] },
        { icon: "globe", tier: "Publish", title: "Internal docs site", parts: ["Rebuilt on every change"] },
      ],
      links: ["CI", "Pages"],
    },
  },
  "eq-docs": {
    source: "Conceptual view only; internal names, data and configuration are omitted.",
    features: [
      { icon: "database", title: "Data model reference", body: "A browsable explorer of the solution's tables and a relationship diagram, generated from live platform metadata." },
      { icon: "workflow", title: "Automation catalogue", body: "New automation flows are detected and get a documentation page and an entry in the overview automatically." },
      { icon: "book", title: "Hand-written guides", body: "App screens, back-office configuration and getting-started material, published on the same site as the generated reference." },
    ],
    engineering: [
      { title: "Generated where it can be", body: "C# generators read metadata from the platform and write Markdown, so references stay in step with the system instead of drifting." },
      { title: "Human-written where it matters", body: "Generated pages cover the what; written guides cover the why and how. The two live side by side in one site." },
      { title: "One pipeline", body: "Generation, build and publishing run in CI/CD, so the published site always reflects the latest metadata and edits." },
    ],
    diagram: {
      nodes: [
        { icon: "database", tier: "Source", title: "Platform metadata", parts: ["Tables and relationships", "Automation flows"] },
        { icon: "code", tier: "Generate · C#", title: "Doc generators", parts: ["Table explorer and ERD", "Flow pages"] },
        { icon: "book", tier: "Content", title: "Markdown", parts: ["Generated + hand-written"] },
        { icon: "globe", tier: "Publish", title: "Docs site", parts: ["MkDocs via CI/CD"] },
      ],
      links: ["API", "Write", "CI"],
    },
  },
  design: {
    source: "Conceptual view only; internal names, data and configuration are omitted.",
    features: [
      { icon: "users", title: "Guide for people", body: "Practical rules for designing the team's apps consistently, adapted from the company's existing design standards." },
      { icon: "code", title: "Reference for AI tools", body: "The same rules written as a structured reference that coding assistants can follow when generating UI." },
      { icon: "globe", title: "One resource page", body: "Official links, the guidelines rendered in the page, an inline document reader, downloads and support contacts in one place." },
    ],
    engineering: [
      { title: "One source of truth", body: "The page renders the source guideline files directly, so nothing is copied and nothing has to be maintained twice." },
      { title: "Built for two readers", body: "People and AI tools need the same rules in different shapes: one readable, one precise and structured." },
      { title: "Clear status", body: "The site states plainly that it is a team guide, not an official company publication, and builds on existing standards rather than replacing them." },
    ],
    diagram: {
      nodes: [
        { icon: "layers", tier: "Input", title: "Company design standards", parts: ["Existing brand system"] },
        { icon: "book", tier: "Author", title: "Team guidelines", parts: ["Guide for people", "AI reference"] },
        { icon: "globe", tier: "Publish", title: "Resource site", parts: ["MkDocs, single page"] },
      ],
      links: ["Adapt", "Build"],
    },
  },
  analytics: {
    source: "Conceptual view of my case solution; the case data and company details are not shown.",
    features: [
      { icon: "chart", title: "Executive overview", body: "A one-screen summary for managers and stakeholders: project size, workload, average activity durations and failure rate." },
      { icon: "layers", title: "Performance and trends", body: "Project performance and historical trends for analysts comparing projects and spotting deviations and delays." },
      { icon: "route", title: "Turbine lifecycle", body: "Follows one turbine from loadout through installation and commissioning to service, for engineers investigating an issue." },
      { icon: "cpu", title: "Technical monitoring", body: "Equipment health with failure analysis, and motion sensor monitoring of movement and vibration." },
    ],
    engineering: [
      { title: "Start from the audience", body: "I mapped who needs what and why before building anything: managers want a quick overview, engineers technical detail, analysts comparisons and trends, stakeholders a clear summary." },
      { title: "Separate the data before modelling it", body: "The source data was split into structure (projects and turbines), activities, equipment health and motion sensors, then related through project and turbine keys." },
      { title: "Consistent report design", body: "Six pages share a navigation menu, KPI cards, charts and slicers, with DAX measures for the figures, so every audience finds things in the same place." },
      { title: "From reports to a full system", body: "I proposed how the prototype could grow: collecting and validating data, storing it, monitoring, alerting and creating tasks. This was a proposal only and was not built." },
    ],
    diagram: {
      nodes: [
        { icon: "database", tier: "Input", title: "Example datasets", parts: ["Projects and turbines", "Activities", "Equipment and sensors"] },
        { icon: "layers", tier: "Model", title: "Power BI data model", parts: ["Project and turbine keys", "DAX measures"] },
        { icon: "chart", tier: "Report", title: "Six report pages", parts: ["Overview to sensor detail", "Navigation, KPIs, slicers"] },
      ],
      links: ["Relate", "Visualise"],
    },
  },
};

// ── Current role: the first card in the work timeline ──
export const internship = {
  when: "2026",
  type: "Internship",
  title: "Digitalization Developer",
  company: "Omterra",
  url: "https://www.omterra.com/global/en/home.html",
  note: "(formerly Siemens Gamesa · Siemens Energy)",
  logos: [{ src: "omterra.svg", name: "Omterra", width: 116, height: 27 }],
  formerLogos: [
    { src: "siemens-gamesa.svg", name: "Siemens Gamesa", width: 95, height: 16 },
    { src: "siemens-energy.svg", name: "Siemens Energy", width: 70, height: 24 },
  ],
  place: "Vejle, Denmark",
  summary:
    "I build internal tools and automation on the Power Platform, with a strong focus on access, governance and documentation.",
  tags: ["React", "TypeScript", "Power Platform", "Dataverse", "MkDocs"],
  highlights: [
    { icon: "lock", text: "Built onboarding and offboarding: granting, transferring and removing access." },
    { icon: "code", text: "Technical documentation and analysis of existing code." },
    { icon: "workflow", text: "Design guidelines and process automation." },
  ],
  link: "#/project/self-service",
};

// ── Previous experience: SQL Server DBA at Atos ──
export const dba = {
  when: "2019 — 2022",
  type: "Full-time",
  title: "SQL Server Database Administrator",
  company: "Atos",
  url: "https://www.atos.ai/",
  logos: [{ src: "atos.svg", name: "Atos", width: 78, height: 26 }],
  place: "Bydgoszcz, Poland",
  also: "SQL Capacity Coordinator for the Achmea contract, 2020 — 2022",
  summary:
    "Administration of an enterprise SQL Server estate: high availability, migrations, performance and 24/7 support, in daily cooperation with application owners, service managers and providers.",
  stats: [
    { value: "~500", label: "SQL Server instances maintained" },
    { value: "12 TB+", label: "largest databases, from small systems up" },
    { value: "24/7", label: "on-call support in a scheduled rotation" },
  ],
  tasks: [
    { icon: "database", title: "Administration", body: "Maintenance across SQL Server 2008 to 2019 and Azure." },
    { icon: "server", title: "High availability", body: "Stand-alone, clustered and Always On Availability Group environments." },
    { icon: "refresh", title: "Backup & recovery", body: "Native SQL, Redgate, Commvault and DPM." },
    { icon: "science", title: "Health checks", body: "Disks, files, jobs, users, performance, configuration and security." },
    { icon: "route", title: "Migrations & lifecycle", body: "Upgrades, decommissions and migrations from other database engines." },
    { icon: "chart", title: "Performance", body: "Instance tuning, troubleshooting and index design." },
    { icon: "book", title: "Reports & recovery plans", body: "Performance reports, root cause analysis, disaster recovery plans and tests." },
    { icon: "layers", title: "Business Intelligence", body: "SSIS deployments and error handling; SSRS reports and users." },
    { icon: "users", title: "Capacity & coordination", body: "Capacity and user management, and coordinating changes across teams." },
  ],
};

// ── Before IT: physiotherapy, often several jobs at the same time ──
export const physio = {
  when: "2016 — 2019",
  type: "Contract and self‑employed",
  title: "Physiotherapist and Massage Therapist",
  company: "MSWiA Hospital, Kinesis and Neuron rehabilitation centres, and my own practice",
  place: "Bydgoszcz, Poland",
  summary:
    "Often several of these jobs at the same time. Hands-on therapy, much of it for people with neurological conditions: after strokes and with cerebral palsy, children included.",
  roles: [
    { period: "2018 — 2019", title: "Physiotherapist", org: "Kinesis Rehabilitation Centre", logo: { src: "kinesis.webp", name: "Kinesis", width: 78, height: 32, plate: "blue" }, url: "https://kinesis-osielsko.pl/", lang: "in Polish", body: "Physiotherapy and massage, one to one, for people with neurological conditions." },
    { period: "2017 — 2019", title: "Physiotherapist", org: "MSWiA Hospital", logo: { src: "mswia.png", name: "MSWiA Hospital", width: 36, height: 48, plate: "none" }, url: "https://www.gov.pl/web/sp-wzoz-mswia-w-bydgoszczy/", lang: "in Polish", body: "Neurology and rehabilitation wards: physical therapy (laser, magnetic field, electrotherapy, ultrasound and more), exercise therapy one to one and in groups, massage by hand and with pneumatic compression, lymphatic drainage and hydrotherapy." },
    { period: "2016 — 2019", title: "Physiotherapist and massage therapist", org: "Own practice (self-employed)", body: "Home visits in Bydgoszcz and the surrounding area: classic massage, lymphatic drainage and kinesio taping." },
    { period: "2016 — 2017", title: "Physiotherapist and massage therapist", org: "Neuron Rehabilitation Centre", logo: { src: "neuron.png", name: "Neuron", width: 102, height: 30 }, url: "https://osrodekneuron.pl/", body: "One-to-one therapy and massage for people with neurological conditions, mainly cerebral palsy and stroke, children included." },
  ],
};

export const education = [
  { period: "2024 — 2028", title: "BEng Software Engineering", org: "VIA University College · specialisation in Machine Learning and AI Engineering", url: "https://www.via.dk/uddannelser/campusser/horsens" },
  { period: "2015 — 2020", title: "BSc and MSc Physiotherapy", org: "Bydgoszcz College", url: "https://bsw.edu.pl/" },
  { period: "2011 — 2016", title: "BEng Biotechnology", org: "University of Technology and Life Sciences, Bydgoszcz", url: "https://pbs.edu.pl/pl/" },
];

// Experience page: everything a recruiter checks after the CV.
export const earlier = [
  { period: "2023", title: "Pick Packer", org: "REMA 1000, Horsens" },
  { period: "2015 — 2016", title: "Shop Assistant", org: "Flying Tiger Copenhagen, Bydgoszcz" },
];
export const certificates = [
  { title: "AZ-900 Microsoft Azure Fundamentals", org: "Microsoft", date: "December 2020" },
  { title: "Applied Skills: Create and manage canvas apps with Power Apps", org: "Microsoft", date: "December 2026" },
  { title: "Applied Skills: Create and manage automated processes by using Power Automate", org: "Microsoft", date: "December 2026" },
  { title: "SQL Database Infrastructure Administration", org: "PSinf · 40 hours", date: "November 2019" },
];
export const languages = [
  ["English", "C1, fluent"],
  ["Polish", "Native"],
  ["Danish", "A2, learning"],
];
export const volunteering = {
  title: "Care and support assistant",
  org: "Alzheimer’s Care Association and Multiple Sclerosis Association, Bydgoszcz",
  period: "2013 — 2016",
};

// About page: how I work. Traits from my Predictive Index and Praice soft-skill assessments (2026), each backed by something I have done.
export type WorkTrait = { icon: string; title: string; body: string; proof: string };
export const howIWork: WorkTrait[] = [
  { icon: "route", title: "Order out of chaos", body: "I map the problem, set up a clear structure and see the work through to the end.", proof: "Scrum Master in three university projects; runbooks and root-cause analysis for around 500 SQL Server instances at Atos." },
  { icon: "workflow", title: "Routine is for machines", body: "Details matter to me, but repetitive manual work makes me impatient, so I automate it.", proof: "Self-Service Administration at Omterra, built with Power Apps and Power Automate." },
  { icon: "lock", title: "Careful where it counts", body: "I check before I act and test before I ship, especially when real data and real users are involved.", proof: "Three years of 24/7 production support; 98 tests in Bestiary, 38 in ReBite, security enforced in the database." },
  { icon: "users", title: "Better together", body: "I work with and through people: I listen, share the credit and put the team’s goal first.", proof: "Group projects at VIA and a two-person team at Omterra, where I am the primary developer." },
  { icon: "book", title: "Knowledge sharing", body: "I explain complex things simply and write them down, so others can carry on without me.", proof: "Documentation for users, administrators and developers, and design guidelines for the team." },
  { icon: "graduation", title: "Quick to learn", body: "New fields don’t scare me: I get up to speed fast and turn what I learn into working results.", proof: "From biotechnology and physiotherapy to databases and machine learning; around 100 certificates and courses, from Azure to Power Platform." },
];
export const atMyBest = ["Clear goals", "Room to learn", "A team to build with", "Problems worth automating"];
