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
  /*  role       : your part in the project (optional)                   */
  /*  cover      : thumbnail image shown on the card                     */
  /*  images     : screenshots shown on the project page                 */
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
      id: "playsoargames",
      title: "PlaySoarGames: App & Website",
      category: "apps",
      client: "Soar Games",
      role: "Solo developer: Unity app, website and backend",
      date: "2026-06",
      featured: true,
      cover: "https://play-lh.googleusercontent.com/dAsVksuIwG3yrwSI1TwV8mOdrUhOxKTsHSSxlw73qnM7zh_YxuySmW2ZTcHPA4b22OXxNfsfq8IGArBqykLv4g=s512",
      images: [
        "https://play-lh.googleusercontent.com/KnfR-ATB0wkQp4PJzZSwg-btzvDyZWQoCqF6dIGXBEANjxZKXbSM3X-3dvkrcw7xTfkwYc9K4_Fwva9RqmoUZw=s1280",
        "https://play-lh.googleusercontent.com/FD1uqUlQ5WgkatIC3ta38NMkKLNOXgfMr5g2vs2vWaKZShTd-iwmoNkra1aIe7UnDzfqm9zBf33_vJJC10mvkQ=s1280",
        "https://play-lh.googleusercontent.com/bS5RWgPfXu7Lueq-gpycEVNlEbn1eaGaZXwWkJys8zeF4fzLDuoll8coCbIQU-9uGgirLLUpRPpY6z4ItyyNfQ=s1280",
        "https://play-lh.googleusercontent.com/4azxS6vqZrJ69O8Q_VEj8nfrp7J6FwdxfzCxqmg1e1kDYN6hFfg76PAt0u-XWSea8BLVmiMkgHtj2Q4OKbOoUgc=s1280",
        "https://play-lh.googleusercontent.com/zK72wKwUUUiX-WqmQ5TzVBhepdZLC_quG0aG4hfKtuTJZ21rC2hRGFtDPUGMoVr2Ow_0hIB0cWNuUXXC6P6F=s1280",
        "https://play-lh.googleusercontent.com/O2IY14HR68kz8C49NjT8G5hwZNe-yrzrn9R3JCfByDdcIim7vfjdo_d2uQMsoZCp0PYzz4VcEIdYlaQPJvVjpA=s1280",
        "https://play-lh.googleusercontent.com/rx2g5JZrnqbjOd5j5q9oTe0wqrKSkZkcHNncC0kIk8RjSBrT10a-8ll1iAdDSf5MF0yF6qpc20N7qtKLZ97m600=s1280",
        "https://play-lh.googleusercontent.com/rQz99J-4qKVW1PYtBAbogi8IuBzZ8c1hIsPuqqaGmoQLuUQaJW_u8HhWPYAi5vu618gb7J8jussUC0eK7Yx_=s1280",
      ],
      summary: "My own game platform: an Android app with 100+ games and a website with 270+ browser games.",
      description: "PlaySoarGames is an arcade platform that I built for Soar Games.\n\nThe Android app is made in Unity. It brings 100+ games into one app: players download the games they want and play them offline.\n\nThe website lets people play 270+ games in the browser, with no download or sign-up. I built the website and the backend myself, with the help of AI tools.",
      highlights: [
        "Built the Unity app, the website and the backend on my own",
        "Downloadable games that run offline, with search and favorites",
        "Published on Google Play and live on the web",
      ],
      tech: ["Unity", "C#", "Android", "PHP", "Web", "AI-assisted development"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SoarGames.PlaySoarGames", icon: "bi-google-play" },
        { label: "Visit website", url: "https://www.playsoargames.com/", icon: "bi-globe" },
      ],
    },
    {
      id: "spendly",
      title: "Spendly: Daily Expense Tracker",
      category: "apps",
      client: "Soar Games",
      role: "Solo developer: build, screenshots and publishing",
      date: "2026-10",
      cover: "https://play-lh.googleusercontent.com/8-7KQ7LNObQOCzgFp_bwbVdILSeLNbUQ4l5iPJbsoqcRaN5liNoB-25lglMJ36TMdApwMn2nxv9FmM96Y0KNBQ=s512",
      images: [
        "https://play-lh.googleusercontent.com/WBEUYfxyUKVo8jqKN02UL--FfivR1r-By-Xb_cth_PMB1QCd66vriBkBMOwPo0S7I2ga4WY2z8jV93Q0ciO5XQ=s1280",
        "https://play-lh.googleusercontent.com/mU3OBLect8P7U8EA1TUo-UOEuZe63iiwiTcEYtiwibf0TpdlYzT-wzqq3YtIwD2fzbYOZ9KB-4XHsIPETAbelQ=s1280",
        "https://play-lh.googleusercontent.com/oRVc8KMQbGT8Pge9xOOTVaPDjA32hRoeH_YXc9gcWDJQu1tox8MdA2lefqR-gG-NVU5Sv-068pcgkSc4hlzK=s1280",
        "https://play-lh.googleusercontent.com/tb7PLLAyAakQZhuKJUwmWfmOs-C73sQdMXRAIGJuOhjd9GgbEJlgxQKpNSn31i7-s-if78kuP9TXBaIdfRQgXQ=s1280",
        "https://play-lh.googleusercontent.com/B2Ev24FPLKkbnh2pVDWsCqIcSGlPRBJQMqcR38o9zfgoVWK3jr7ebkxvCVQm3bXd4Lh8m-ECZNhiXt_OaHgYGw=s1280",
        "https://play-lh.googleusercontent.com/djH_j4QX6HwpKM3HAahZuSmyEbkD37Gw6wa7Tny8y2xLwW81iYOqYXeKEzIyhipYY884vP8MEivytiB_r37vvpU=s1280",
        "https://play-lh.googleusercontent.com/Gu1CKOdQjUJ3v0T1stoB0yppcTygZwJV7rLmvpEX9toznSJzU3k-Ee1qAterkUds03yBiAX26lbZssiovNXbN88=s1280",
        "https://play-lh.googleusercontent.com/TPcskpHYp8oEke_KNjBK-kC8Iy5MwUdszp3O14RYDHx-WOZcI0QuCKUOu38k6D4amxgbwg9FOd7V0YAgj6E4=s1280",
      ],
      summary: "Offline, private expense tracker built in Flutter.",
      description: "Spendly is a simple daily expense tracker that shows where your money goes, with totals, charts and trends. It works fully offline, needs no account and keeps data on the phone.\n\nI built it in Flutter with the help of AI tools, made the store screenshots and published it myself.",
      highlights: [
        "Spending breakdown by category and trend charts",
        "Backup, restore and export to CSV or JSON",
        "Multiple currencies, light and dark themes",
      ],
      tech: ["Flutter", "Dart", "Android", "AI-assisted development"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.soargames.spendly", icon: "bi-google-play" },
      ],
    },
    {
      id: "arrow-path",
      title: "Arrow Path: Arrow Escape",
      category: "mobile",
      client: "Soar Games",
      role: "Solo developer",
      date: "2026-08",
      cover: "https://play-lh.googleusercontent.com/hU_oJi9lmpeyqeMBe2YTsAgxO7ALzX-bDhpKKTJu8whLeGhA-wZc_8QHo0c19qhZKVHlNw2iZ55wnSA8ff16=s512",
      images: [
        "https://play-lh.googleusercontent.com/C0oXE_YMvAQyGlv64WgIGf3U7-9kZ8FDc11E3PnY1yVBA2uyGDEa9XxmeuUsaJs4rVyl5CySGT9gH8o01JENgQ=s1280",
        "https://play-lh.googleusercontent.com/FjDtH5kxII4ix-dL4kUVOgAb7ayBWMjAAr1DlSrr1ba4F6mXycV0hlKWXgBZk7hY1N-jzTvMkNJ8q08psOoPYw=s1280",
        "https://play-lh.googleusercontent.com/pmXfkog_6D89YvX3zwmgKPrKCpOZyN9hEbXczY11ZqYqcL-LC7tQweLDel9J5eyAw_i_TcRMxwvv8gYHanHlHA=s1280",
        "https://play-lh.googleusercontent.com/MtzJnq8OVXhKmiACtgaK7pn6n6v6cfF1Fknqlf38I06IJBmRLkJlXf7nFyaVG4zr3bT8puIy6-cLOpHOoK6oLA=s1280",
        "https://play-lh.googleusercontent.com/VRO7PvrZswMXSPmpBaNs0hZmnCAYrIjG-ZCKvahybqMDC3fk2bv6M2Zf7v_cKnBaVryK-rJwkUY8B8dQg9ga=s1280",
        "https://play-lh.googleusercontent.com/9mxslfFCEwAVJxAutu-c2qLZ2a0Vb-Cpk8xzK1eZroJZXtt-Zw3emTL0MLlPoL7RMvYjDnHVoegJ3D1QYRJeHg=s1280",
        "https://play-lh.googleusercontent.com/afQImP9z2GOhVflG8_XxeZyQtrXy4h5NjoCf2LskcCU3b6N06MBnQ5P_PCeilBQd62vqy-JJCmTg1EJmet3v2Zs=s1280",
        "https://play-lh.googleusercontent.com/kxfVwmqx_xhwuHSPUbNmZYR1654wFwewOSFFSpoyk1rala_JjVjEDmGq9Xs3f1r89soDdJsqYEuWOemXH1meWXk=s1280",
      ],
      summary: "Minimalist puzzle game: find the way through directional mazes.",
      description: "A minimalist puzzle game where you think ahead and work your way through directional mazes. I made it on my own for Soar Games.",
      highlights: [
        "Dozens of levels, from casual to brain teasers",
        "Unlockable trails, patterns and skins",
        "Daily rewards",
      ],
      tech: ["Unity", "C#", "Android", "Puzzle"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.soargames.ArrowsMaster", icon: "bi-google-play" },
      ],
    },
    {
      id: "jp-spinner",
      title: "JP Spinner: Fidget Spinner",
      category: "mobile",
      client: "Soar Games",
      role: "Developer",
      date: "2022-06",
      cover: "https://play-lh.googleusercontent.com/NKWJtL5DBHB0t4NvN8bynWNssc34Q129rdm8hobM6bhY3wQV4Fs4YR6JjjuUJWyh-unIIwoxCjxtf_V0ApXW1Q=s512",
      images: [
        "https://play-lh.googleusercontent.com/GNKCUT3jAw78YuT7ekKSAMnHNBgxCO6-Mc9riwGBrg9N-T2yYEI9p3RO918pyVWGkX-IwcTTHppVcZnho1Wi4A=s1280",
        "https://play-lh.googleusercontent.com/XZlbNOLXHq7yOkN9vXi2m10iPefGwEcr_y4iRcnJ9ZHZgwf1aAzZQcbV2WH1Th3zZExtldfdb2E-FLErGC-vrCM=s1280",
        "https://play-lh.googleusercontent.com/I5LX00yIJ0g9YlmV2qzorPwlKGympa6wlz6PdaR3tgpOAzoSYrQK1pFRTMsNVuctJ5cZh76i3xFKNH_kvUSMsA=s1280",
        "https://play-lh.googleusercontent.com/Wf1jIyDIcyvrIiUj9LNZb7gYXI-tH-1WSyJo-ldXXjqm0zN-hM5PKi1VdX3w9BIO2J6RTJJlAJfHKJP2chLVmsU=s1280",
        "https://play-lh.googleusercontent.com/5G4SIQbhuqUVKSkFXgl8GiC8CZonTNXR9gn2jil3tWo2VJ-bThTm5f5AADa-wNiBPC2z1i2eKsqD_JXW2E-aDA=s1280",
        "https://play-lh.googleusercontent.com/MSP_pBSN5piR07E0LYD3LbguYbTWeiOq891C_G3OlZHftVLAVvaofbbTyAOEpe--OWYUefx7gCiiYIS33TficQ=s1280",
        "https://play-lh.googleusercontent.com/XBYxHQWCVoQZ8bfs1GUFcrIFfAhg_BZ_EPY_K_OMgNIhkroHKXrvRmSGrtf3V0uVCUO8vGBZ-gPIz48tGr0f=s1280",
        "https://play-lh.googleusercontent.com/yF77eA8zNmWP2BoM_YAq_yCsc9mlQ5dl000tllxVUj_vh9A1xMYQO_KaxEM3lJHXCBsM7DBGVhUmZHd2SLHflA=s1280",
      ],
      summary: "One-tap arcade game: climb upward with a fidget spinner and dodge saw blades.",
      description: "A one-tap arcade game where you steer a fidget spinner upward, dodge spinning saw blades and use boost arrows to climb higher. Made in Unity and published by Soar Games.",
      highlights: [
        "One-touch controls",
        "Unlockable spinner designs and coin rewards",
        "Level-based progression, playable offline",
      ],
      tech: ["Unity", "C#", "Android", "Arcade"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.SOARGAMES.JP_Spinner", icon: "bi-google-play" },
      ],
    },

    /* ---- TEMPLATE: copy this block to add a new project ----
    {
      id: "my-new-game",
      title: "My New Game",
      category: "ai",                       // mobile | apps | multiplayer | xr | ai | other
      client: "Personal Project",
      role: "Solo developer",              // optional
      date: "2026-09",
      featured: true,
      cover: "assets/img/my-new-game.png",
      images: ["assets/img/my-new-game-1.png"],
      video: "https://www.youtube.com/watch?v=XXXXXXXX",   // optional
      summary: "One line shown on the card.",
      description: "Longer description for the project page. What it is, your role, the hard problems you solved.",
      highlights: ["Optional bullet 1", "Optional bullet 2"],  // optional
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
