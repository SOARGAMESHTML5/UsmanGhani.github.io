/* =====================================================================
   PORTFOLIO DATA — this is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   • Every section of the website is built from the data below.
   • To add something, copy an existing { ... } block, paste it,
     and change the values. Don't forget the comma between blocks.
   • Images go in  assets/img/  (file names are case-sensitive on
     GitHub Pages: "Dino.png" and "dino.png" are different files).
   • Dates use "YYYY-MM" (e.g. "2024-03"). Use "present" for an
     ongoing job. Years of experience are calculated automatically.
   ===================================================================== */

const PORTFOLIO = {

  /* ------------------------------------------------------------------ */
  /* 1. PROFILE                                                          */
  /* ------------------------------------------------------------------ */
  profile: {
    name: "Usman Ghani",
    title: "Lead Game Developer",
    // Rotating words under your name in the hero section
    roles: [
      "Lead Unity Game Developer",
      "Systems Architect",
      "AR / VR / MR / XR Developer",
      "Multiplayer Developer (Photon)",
      "AI, LLM & ML in Unity",
      "Founder of Soar Games",
    ],
    tagline:
      "I build scalable, high-performance games and immersive XR experiences, and I bring AI into Unity: local LLMs, voice AI and ML-trained NPCs. 100+ projects so far, and I learn something new every day.",
    photo: "assets/img/profile.jpg",
    location: "Islamabad, Pakistan",
    email: "usmanghani.inbox@gmail.com",
    phone: "+92 317 1675472",
    cv: "assets/Usman_Ghani_CV.pdf", // replace this PDF whenever your CV changes
    openToWork: true, // shows the "Open to opportunities" badge
    socials: [
      { label: "LinkedIn", icon: "bi-linkedin", url: "https://www.linkedin.com/in/usmanghani-profile/" },
      { label: "GitHub", icon: "bi-github", url: "https://github.com/UsmanGhaniCode" },
      { label: "Soar Games", icon: "bi-controller", url: "http://www.playsoargames.com/" },
      // { label: "YouTube", icon: "bi-youtube", url: "https://youtube.com/@yourchannel" },
      // { label: "itch.io", icon: "bi-joystick", url: "https://yourname.itch.io" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 2. ABOUT (each string is one paragraph)                             */
  /* ------------------------------------------------------------------ */
  about: [
    "I'm a Lead Unity Game Developer and Systems Architect. I build scalable, high-performance and immersive experiences for iOS, macOS, Android, WebGL, desktop and XR. My core is Unity and C#. I design multiplayer systems, optimize large projects for performance, and lead teams from architecture through to production.",
    "I care about clean architecture, maintainable code, strong Git workflows and mentoring developers, so the games we ship are production-ready and can grow.",
    "I've worked on 100+ projects across mobile, desktop, WebGL and AR/VR/MR. I'm also the founder of Soar Games (playsoargames.com), where I publish my own titles.",
    "These days I'm bringing AI into games. I integrate local LLMs into Unity, build voice pipelines (speech-to-text, text-to-speech and voice-to-voice), and train machine-learning NPCs. I'm also studying AI, ML, deep learning and data science, and I'm especially interested in backend systems and system architecture.",
    "I learn something new every day and try to get a little better with every project.",
  ],

  /* Numbers shown in the stats strip (max 3 here).
     "Years of experience" is calculated automatically. */
  extraStats: [
    { value: "100+", label: "Projects worked on" },
    { value: "6+", label: "Platforms shipped" },
    { value: "1", label: "Game studio founded" },
  ],

  /* ------------------------------------------------------------------ */
  /* 3. SKILLS (add/remove groups or items freely)                       */
  /* ------------------------------------------------------------------ */
  skills: [
    {
      group: "Engine & Languages",
      icon: "bi-cpu",
      items: ["Unity 2D", "Unity 3D", "C#", "HTML5"],
    },
    {
      group: "Architecture",
      icon: "bi-diagram-3",
      items: ["OOP", "Clean Architecture", "SOLID", "Systems Architecture", "Design Patterns"],
    },
    {
      group: "Multiplayer & Backend",
      icon: "bi-hdd-network",
      items: ["Photon PUN", "Photon Fusion", "Photon Voice", "Photon Chat", "Real-time Systems", "REST API Integration"],
    },
    {
      group: "XR & Hardware",
      icon: "bi-headset-vr",
      items: ["AR", "VR", "MR", "XR", "Orbbec Astra", "Interactive Wall Games"],
    },
    {
      group: "Optimization",
      icon: "bi-speedometer2",
      items: ["Addressables", "Memory Management", "Build Optimization", "Profiling"],
    },
    {
      group: "AI in Games",
      icon: "bi-stars",
      items: ["Local LLM Integration in Unity", "Speech-to-Text", "Text-to-Speech", "Voice-to-Voice", "ML-trained NPCs", "AI-driven Gameplay"],
    },
    {
      group: "AI / ML / Data (learning)",
      icon: "bi-graph-up",
      items: ["Machine Learning", "Deep Learning", "Data Science", "Python"],
    },
    {
      group: "Backend & Architecture",
      icon: "bi-server",
      items: ["Backend Systems", "System Architecture", "APIs", "Scalable Design"],
    },
    {
      group: "Platforms",
      icon: "bi-phone",
      items: ["Android", "iOS", "macOS", "Windows", "WebGL", "XR Headsets"],
    },
    {
      group: "Workflow & Monetization",
      icon: "bi-git",
      items: ["Git", "Agile", "Team Leadership", "Mentoring", "AdMob", "Unity Ads"],
    },
  ],

  /* ------------------------------------------------------------------ */
  /* 4. EXPERIENCE (newest first)                                        */
  /*    end: "present" for a current job                                 */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      role: "Founder & Game Developer",
      company: "Soar Games",
      location: "playsoargames.com",
      url: "http://www.playsoargames.com/",
      type: "Own studio",
      start: "2022-05", // ← change to the real start month
      end: "present",
      points: [
        "Founded Soar Games and built playsoargames.com to publish my own games.",
        "Designed, developed and released mobile titles on Google Play, including JP Spinner, Dunk Ball, Crashy Race, Knife Shooting, Color Shooting 2D and Car Driving Simulator 3D.",
        "Handled the full cycle myself: game design, development, monetization (AdMob, Unity Ads) and store publishing.",
      ],
      tags: ["Founder", "Unity", "Mobile", "Publishing"],
    },
    {
      role: "Lead Game Developer",
      company: "Eyesight Electronics",
      location: "United Kingdom · Remote",
      type: "Full-time",
      start: "2023-09",
      end: "2026-08",
      points: [
        "Developed software and games for Mac, Windows and mobile with consistent performance on every platform.",
        "Guided and mentored the development team and set up the collaboration practices behind each release.",
        "Planned and tracked milestones and managed projects so high-quality products shipped on time.",
        "Brought in new technologies and industry trends to keep the products creative and current.",
      ],
      tags: ["Unity", "C#", "Cross-platform", "Leadership"],
    },
    {
      role: "Senior Game Developer",
      company: "Section Soft",
      location: "Islamabad, Pakistan",
      type: "Part-time",
      start: "2024-03",
      end: "2026-08",
      points: [
        "Worked on multiple products for WebGL, Windows and Android.",
        "Developed VR applications, Orbbec Astra depth-camera integrations and interactive wall games.",
        "Built optimized, engaging cross-platform experiences.",
      ],
      tags: ["VR", "Orbbec Astra", "WebGL", "Interactive Walls"],
    },
    {
      role: "Game Developer",
      company: "AptechMedia",
      location: "Islamabad, Pakistan",
      type: "Full-time",
      start: "2021-08",
      end: "2023-08",
      points: [
        "Wrote clean, efficient C# in Unity for smooth gameplay mechanics.",
        "Optimized games to run well on PC, Web and mobile.",
        "Solved complex technical problems to improve performance and player experience.",
        "Worked on project planning, progress tracking and Agile delivery.",
      ],
      tags: ["Unity", "Photon", "Multiplayer", "Mobile"],
    },
  ],

  /* ------------------------------------------------------------------ */
  /* 5. PROJECTS                                                         */
  /*  id         : unique, no spaces (used in the project page URL)      */
  /*  category   : one of the keys in projectCategories below            */
  /*  role       : your title on the project, e.g. Lead Game Developer   */
  /*  summary    : short line shown under the name                       */
  /*  description: what your role was (project page)                     */
  /*  work       : boxes listing what you did, each with title + points  */
  /*  cover      : icon shown on the card and the project page           */
  /*  video      : optional YouTube link                                 */
  /*  links      : buttons on the project page (store, WebGL, GitHub…)   */
  /*  featured   : true = shown first                                    */
  /* ------------------------------------------------------------------ */
  projectCategories: {
    mobile: "Mobile Games",
    apps: "Apps & Web",
    multiplayer: "Multiplayer & Metaverse",
    xr: "XR / Interactive",
    ai: "AI / ML",
    other: "Other",
  },

  projects: [
    {
      id: "amblyofix",
      title: "AmblyoFix: Lazy Eye Therapy",
      category: "apps",
      client: "Eyesight Electronics",
      role: "Lead Game Developer",
      date: "Sep 2023 – Aug 2026",
      featured: true,
      cover: "https://www.amblyofix.org/android-chrome-192x192.png",
      summary: "Game-based therapy for amblyopia (lazy eye) on Windows, Mac, iOS and Android.",
      description:
        "I was the Lead Game Developer on AmblyoFix. I built the application from scratch in Unity and led the whole team behind the product, including backend developers, graphic designers and marketing.",
      work: [
        {
          title: "Application",
          icon: "bi-controller",
          points: [
            "Built the application from scratch in Unity",
            "Created therapy games that train both eyes together with the AmblyoFix 3D glasses",
            "Implemented automatic progress tracking and difficulty that adjusts to the player",
            "Included a built-in visual acuity test",
          ],
        },
        {
          title: "Platforms",
          icon: "bi-phone",
          points: [
            "Delivered desktop versions for Windows and Mac",
            "Delivered mobile and tablet versions for iOS and Android",
            "Built web games for the product",
          ],
        },
        {
          title: "Team leadership",
          icon: "bi-people",
          points: [
            "Led a full cross-functional team",
            "Worked with backend developers, graphic designers and the marketing team",
            "Took the product from the first build to launch",
          ],
        },
      ],
      tech: ["Unity", "C#", "Windows", "macOS", "iOS", "Android", "Web"],
      links: [
        { label: "Visit website", url: "https://www.amblyofix.org/", icon: "bi-globe" },
      ],
    },
    {
      id: "playsoargames",
      title: "PlaySoarGames: App & Website",
      category: "apps",
      client: "Soar Games",
      role: "Solo Developer (app, website, backend)",
      date: "2026-06",
      featured: true,
      cover: "https://play-lh.googleusercontent.com/dAsVksuIwG3yrwSI1TwV8mOdrUhOxKTsHSSxlw73qnM7zh_YxuySmW2ZTcHPA4b22OXxNfsfq8IGArBqykLv4g=s512",
      summary: "My own game platform: an Android app with 100+ games and a website with 270+ browser games.",
      description:
        "I built PlaySoarGames on my own for Soar Games: the Unity mobile app, the website and the backend behind it.",
      work: [
        {
          title: "Unity mobile app",
          icon: "bi-phone",
          points: [
            "Built the Android app in Unity with a library of 100+ games",
            "Implemented game downloads, so players can play offline",
            "Added search, Favorites and a Downloaded collection",
            "Integrated ads, with rewarded ads to unlock game downloads",
          ],
        },
        {
          title: "Website",
          icon: "bi-globe",
          points: [
            "Built playsoargames.com with 270+ games that run in the browser, with no sign-up",
            "Added game categories, search, favorites and recently played",
            "Added a daily challenge and a game of the day",
          ],
        },
        {
          title: "Backend and release",
          icon: "bi-server",
          points: [
            "Developed the PHP backend of the website",
            "Published the app on Google Play and keep it updated",
            "Put the website live",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "PHP", "Web"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SoarGames.PlaySoarGames", icon: "bi-play-fill" },
        { label: "Visit website", url: "https://www.playsoargames.com/", icon: "bi-globe" },
      ],
    },
    {
      id: "spendly",
      title: "Spendly: Daily Expense Tracker",
      category: "apps",
      client: "Soar Games",
      role: "Solo App Developer",
      date: "2026-10",
      cover: "https://play-lh.googleusercontent.com/8-7KQ7LNObQOCzgFp_bwbVdILSeLNbUQ4l5iPJbsoqcRaN5liNoB-25lglMJ36TMdApwMn2nxv9FmM96Y0KNBQ=s512",
      summary: "Daily expense tracker that works fully offline.",
      description:
        "I built Spendly on my own in Flutter, from the first screen to the Google Play release.",
      work: [
        {
          title: "Expense tracking",
          icon: "bi-wallet2",
          points: [
            "Implemented adding, editing and deleting expenses in a few taps",
            "Built ready-made and custom categories with icons and colours",
            "Added search and filters for the spending history",
          ],
        },
        {
          title: "Reports and data",
          icon: "bi-graph-up",
          points: [
            "Built totals, a category breakdown chart and spending trends",
            "Stored data on the device, so the app works fully offline with no account",
            "Implemented backup, restore and export to CSV and JSON",
          ],
        },
        {
          title: "Design and release",
          icon: "bi-play-fill",
          points: [
            "Added light and dark themes and multiple currencies",
            "Made the store screenshots",
            "Published the app on Google Play",
          ],
        },
      ],
      tech: ["Flutter", "Dart", "Android"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.soargames.spendly", icon: "bi-play-fill" },
      ],
    },
    {
      id: "arrow-path",
      title: "Arrow Path: Arrow Escape",
      category: "mobile",
      client: "Soar Games",
      role: "Solo Game Developer",
      date: "2026-08",
      cover: "https://play-lh.googleusercontent.com/hU_oJi9lmpeyqeMBe2YTsAgxO7ALzX-bDhpKKTJu8whLeGhA-wZc_8QHo0c19qhZKVHlNw2iZ55wnSA8ff16=s512",
      summary: "Minimalist puzzle game: find the way through directional mazes.",
      description:
        "I made this puzzle game on my own for Soar Games, from gameplay to release.",
      work: [
        {
          title: "Gameplay",
          icon: "bi-controller",
          points: [
            "Implemented the directional maze puzzle mechanics",
            "Built smooth, simple controls",
            "Created levels that range from casual to brain teasers",
          ],
        },
        {
          title: "Progression",
          icon: "bi-trophy",
          points: [
            "Added a coin system",
            "Built unlockable trails, patterns and skins",
            "Added daily rewards",
          ],
        },
        {
          title: "Look and release",
          icon: "bi-play-fill",
          points: [
            "Gave the game a clean, minimalist vector look",
            "Published it on Google Play",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "Puzzle"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.soargames.ArrowsMaster", icon: "bi-play-fill" },
      ],
    },
    {
      id: "jp-spinner",
      title: "JP Spinner: Fidget Spinner",
      category: "mobile",
      client: "Soar Games",
      role: "Solo Game Developer",
      date: "2022-06",
      cover: "https://play-lh.googleusercontent.com/NKWJtL5DBHB0t4NvN8bynWNssc34Q129rdm8hobM6bhY3wQV4Fs4YR6JjjuUJWyh-unIIwoxCjxtf_V0ApXW1Q=s512",
      summary: "One-tap arcade game: climb upward with a fidget spinner and dodge saw blades.",
      description:
        "I developed this game in Unity for Soar Games and handled it from design to release.",
      work: [
        {
          title: "Gameplay",
          icon: "bi-controller",
          points: [
            "Implemented one-tap left and right steering",
            "Built saw-blade obstacles, hearts and boost arrows",
            "Added level-based progression",
          ],
        },
        {
          title: "Rewards",
          icon: "bi-trophy",
          points: [
            "Added coin rewards",
            "Built a shop of unlockable spinner designs",
          ],
        },
        {
          title: "Release",
          icon: "bi-play-fill",
          points: [
            "Made the game playable offline",
            "Published it on Google Play and updated it",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "Arcade"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SOARGAMES.JP_Spinner", icon: "bi-play-fill" },
      ],
    },

    {
      id: "xana",
      title: "XANA Metaverse",
      category: "multiplayer",
      client: "XANA (Japan)",
      role: "Game Developer",
      date: "", // ← add the dates you worked on it, e.g. "Jan 2022 – Aug 2023"
      cover: "https://play-lh.googleusercontent.com/hdsnJNgenuBaIYoS2g7TwccL8hRFfwuIkPdR9cTjYdcWjsZ90LTUAMW5twYd0cbRCDYbh0Brk8WVXM24yKHPBxo=s512",
      summary: "Japanese metaverse app for mobile and desktop.",
      description:
        "I worked on XANA, a product of a Japanese company, as a Game Developer in the development team. My work covered optimization, new features and bug fixing, along with the integration of APIs, authentication, NFTs and blockchain.",
      work: [
        {
          title: "Optimization and fixes",
          icon: "bi-speedometer2",
          points: [
            "Optimized the application",
            "Fixed bugs",
            "Worked on the Android, iOS, Mac and desktop app",
          ],
        },
        {
          title: "Features and integration",
          icon: "bi-puzzle",
          points: [
            "Developed new features",
            "Integrated APIs",
            "Implemented authentication",
          ],
        },
        {
          title: "NFT and blockchain",
          icon: "bi-link-45deg",
          points: [
            "Implemented NFT features with the team",
            "Implemented blockchain integration with the team",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "iOS", "macOS", "Windows", "NFT", "Blockchain"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.nbi.xana", icon: "bi-play-fill" },
        { label: "Visit website", url: "https://xana.net/", icon: "bi-globe" },
      ],
    },

    {
      id: "chiragh",
      title: "Chiragh: Learning Games",
      category: "apps",
      client: "Soar Games",
      role: "Solo Developer (games, front end, backend)",
      date: "2022 – present",
      featured: true,
      cover: "https://www.chiraghpk.com/chiraghpk-logo-180-180.png",
      summary: "Pakistan's school curriculum turned into interactive learning games.",
      description:
        "I built Chiragh on my own: the website's front end and backend, and all of its games. It turns Pakistan's school curriculum into interactive games, chapter by chapter.",
      work: [
        {
          title: "Learning games",
          icon: "bi-controller",
          points: [
            "Made all the games myself, built around textbook chapters",
            "Added a Boss Exam at the end of a chapter",
            "Supported Urdu and English, with audio instructions for young children",
            "Made downloaded chapters playable offline",
          ],
        },
        {
          title: "Website front end",
          icon: "bi-globe",
          points: [
            "Built the website and its interface",
            "Let children pick their province, class and subject",
            "Covered the Federal, Punjab and KPK boards",
          ],
        },
        {
          title: "Backend",
          icon: "bi-server",
          points: [
            "Developed the PHP backend",
            "Added parent accounts and subscriptions",
            "Built progress tracking with streaks and weak topics",
          ],
        },
      ],
      tech: ["HTML5", "JavaScript", "PHP", "Web"],
      links: [
        { label: "Visit website", url: "https://www.chiraghpk.com/", icon: "bi-globe" },
      ],
    },

    {
      id: "dinosaur-hunting",
      title: "The World of Dinosaur Hunting",
      category: "mobile",
      client: "AptechMedia",
      role: "Game Developer",
      date: "2022-03",
      cover: "https://play-lh.googleusercontent.com/WyMXotImbwb-ueCVn7pwo4wlE2Z-EY081Qagno70VOV3BBK7pznzPPAYqsdi5BTX9BTHab5DtuMcZXuzACTsYA=s512",
      summary: "3D dinosaur game: rampage through a city and complete missions.",
      description:
        "I was the Game Developer on this 3D game for AptechMedia and built the whole game myself, from gameplay to analytics and ads.",
      work: [
        {
          title: "Gameplay",
          icon: "bi-controller",
          points: [
            "Built the 3D dinosaur controls and attacks",
            "Implemented city destruction, with cars, traffic and crowds",
            "Created destruction and hunting missions across city and jungle",
          ],
        },
        {
          title: "Progression",
          icon: "bi-trophy",
          points: [
            "Implemented mission points and achievements",
            "Added 20+ dinosaurs to play with",
            "Built the game's UI",
          ],
        },
        {
          title: "Ads, analytics and release",
          icon: "bi-graph-up",
          points: [
            "Integrated AdMob",
            "Implemented analytics",
            "Released the game on Google Play",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "AdMob", "Analytics"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.aptechmedia.dinosaur.attack.dino.games", icon: "bi-play-fill" },
      ],
    },

    {
      id: "kmoove",
      title: "Kmoove: Interactive Wall Games",
      category: "xr",
      client: "Kmoove",
      role: "Team Lead",
      date: "", // ← add the dates you worked on it, e.g. "Mar 2024 – Aug 2026"
      featured: true,
      cover: "https://kmoove.com/__l5e/assets-v1/5e51a20a-c112-44ef-9f2c-2155a770634a/kmoove-logo.webp",
      summary: "Games projected on a wall and played by throwing balls, for fun, exercise and therapy.",
      description:
        "I was the Team Lead on this project, working with a team of about 10 to 12 people, and I made many of the interactive games for Kmoove.",
      work: [
        {
          title: "Interactive games",
          icon: "bi-controller",
          points: [
            "Developed many interactive wall games",
            "Built games that children play physically, by throwing balls at the wall",
            "Designed play that supports exercise and therapy",
          ],
        },
        {
          title: "Projection setup",
          icon: "bi-projector",
          points: [
            "Built games for a projector that turns a wall into the playing surface",
            "Made the games react to balls hitting the wall",
          ],
        },
        {
          title: "Team leadership",
          icon: "bi-people",
          points: [
            "Led the team on the project",
            "Worked together with a team of 10 to 12 people",
          ],
        },
      ],
      tech: ["Unity", "C#", "Interactive Wall", "Projection"],
      links: [
        { label: "Visit website", url: "https://kmoove.com/en", icon: "bi-globe" },
      ],
    },

    {
      id: "car-driving-simulator",
      title: "Ultimate Driving Experience 3D",
      category: "mobile",
      client: "Soar Games",
      role: "Solo Game Developer",
      date: "2022-11",
      cover: "https://play-lh.googleusercontent.com/oqpNum4HYvdVPoiv60lNwmRUK599QMmPJWZUZKVQX3mIUn3zQ8tL8yppzeiOVp__zEaYyIpFxkvFD5wBlg1U=s512",
      summary: "3D car driving simulator with realistic physics.",
      description:
        "I was the Game Developer on this 3D car simulator and built the whole game myself, from the start to the Google Play release.",
      work: [
        {
          title: "Driving and cars",
          icon: "bi-controller",
          points: [
            "Implemented 3D car driving with realistic physics",
            "Added a selection of cars to choose from",
            "Built car customization, such as paint and upgrades",
          ],
        },
        {
          title: "Ads and analytics",
          icon: "bi-graph-up",
          points: [
            "Integrated AdMob",
            "Implemented analytics",
            "Integrated Firebase",
          ],
        },
        {
          title: "Build and release",
          icon: "bi-play-fill",
          points: [
            "Developed the whole game from scratch",
            "Published it on Google Play and updated it",
          ],
        },
      ],
      tech: ["Unity", "C#", "Android", "AdMob", "Firebase"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SOARGAMES.CarDrivingSimulator3D", icon: "bi-play-fill" },
      ],
    },

    /* ---- TEMPLATE: copy this block to add a new project ----
    {
      id: "my-new-game",
      title: "My New Game",
      category: "ai",                       // mobile | apps | multiplayer | xr | ai | other
      client: "Personal Project",
      role: "Lead Game Developer",
      date: "2026-09",
      featured: true,
      cover: "assets/img/my-new-game.png",
      video: "https://www.youtube.com/watch?v=XXXXXXXX",   // optional
      summary: "One line shown on the card.",
      description: "What your role was on this project.",
      work: [
        { title: "Gameplay", icon: "bi-controller", points: ["What you implemented"] },
      ],
      tech: ["Unity", "ML-Agents", "Python"],
      links: [
        { label: "GitHub", url: "https://github.com/...", icon: "bi-github" },
        { label: "Play", url: "https://...", icon: "bi-play-circle" },
      ],
    },
    ---------------------------------------------------------- */
  ],

  /* ------------------------------------------------------------------ */
  /* 6. AI / ML LAB: what you're currently learning or building          */
  /*    status: "Learning" | "Building" | "Done"                         */
  /* ------------------------------------------------------------------ */
  lab: [
    {
      title: "Local LLMs inside Unity",
      status: "Building",
      icon: "bi-chat-square-dots",
      text: "Running large language models locally and connecting them to Unity, so characters can hold real conversations without relying on a cloud API.",
    },
    {
      title: "Voice AI: STT, TTS & Voice-to-Voice",
      status: "Building",
      icon: "bi-mic",
      text: "Speech-to-text, text-to-speech and full voice-to-voice pipelines in Unity, so players can talk to characters and hear them answer.",
    },
    {
      title: "ML-trained NPCs",
      status: "Building",
      icon: "bi-robot",
      text: "Training NPCs with machine learning in Unity, so their behaviour is learned rather than hand-scripted.",
    },
    {
      title: "AI-powered Games",
      status: "Building",
      icon: "bi-controller",
      text: "Building games with AI at the core: AI-driven characters, dynamic content, and gameplay designed around AI systems.",
    },
    {
      title: "AI, ML, Deep Learning & Data Science",
      status: "Learning",
      icon: "bi-diagram-2",
      text: "Studying the foundations properly: how models learn, neural networks, training pipelines, and working with data in Python.",
    },
    {
      title: "Backend & System Architecture",
      status: "Learning",
      icon: "bi-server",
      text: "Going deeper into backend systems and architecture: scalable servers, APIs and the infrastructure behind multiplayer and AI features.",
    },
  ],

  /* ------------------------------------------------------------------ */
  /* 7. EDUCATION & CERTIFICATIONS                                       */
  /* ------------------------------------------------------------------ */
  education: [
    {
      degree: "BS Computer Science",
      school: "Bacha Khan University",
      location: "Charsadda, Pakistan",
      start: "2017-09",
      end: "2022-09",
    },
  ],

  certifications: [
    { name: "The Ultimate Guide to Video Game Optimisation", issuer: "" },
    { name: "Unity VR/XR Developer: Make Immersive Virtual Reality Games", issuer: "" },
    { name: "Unity Junior Programmer", issuer: "Unity" },
    { name: "Unity VR Development", issuer: "" },
    { name: "Math For Video Games: The Fastest Way To Get Smarter At Math", issuer: "" },
    // { name: "New Certificate", issuer: "Coursera", url: "https://link-to-certificate" },
  ],
};
