const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio",
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Articles",
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact",
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills",
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Archive",
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [];

const techStack = [
    {
        category: "Frontend",
        items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
        category: "Backend",
        items: ["Node.js", "REST APIs"],
    },
    {
        category: "Database",
        items: ["PostgreSQL", "Supabase", "SQL"],
    },
    {
        category: "Mobile",
        items: ["Kotlin", "Jetpack Compose", "Android", "Java"],
    },
    {
        category: "Tools",
        items: ["Git", "GitHub", "Android Studio"],
    },
    {
        category: "AI-Assisted Development",
        items: ["Claude Code", "Codex", "OpenCode"],
    },
];

const socials = [
    {
        id: 1,
        text: "GitHub",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/alexsanderfer",
    },
    {
        id: 2,
        text: "Twitter/X",
        icon: "/icons/twitter.svg",
        bg: "#ff866b",
        link: "https://x.com/_alexsanderfer",
    },
    {
        id: 3,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://www.linkedin.com/in/alexsanderfer/",
    },
];

const CONTACT_EMAIL = "afgouveia90@gmail.com";

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        img: "/images/gal1.png",
    },
    {
        id: 2,
        img: "/images/gal2.png",
    },
    {
        id: 3,
        img: "/images/gal3.png",
    },
    {
        id: 4,
        img: "/images/gal4.png",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
    CONTACT_EMAIL,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // ▶ Project 1 — Ambrosi
        {
            id: 1,
            name: "Ambrosi",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: 1,
                    name: "Ambrosi.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Ambrosi is a web platform for immersive romantic roleplay and AI companionship with custom characters.",
                        "Built with Next.js, TypeScript, and Supabase (auth, database, admin/moderation dashboard, credits system, character creation studio, and per-conversation personas).",
                        "Currently in testing phase — no paying users yet. Live at https://converso.space",
                    ],
                },
                {
                    id: 2,
                    name: "converso.space",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://converso.space",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "ambrosi-placeholder.txt",
                    icon: "/images/plain.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-52 right-80",
                    description: ["Screenshot placeholder — will add real Ambrosi screenshot later."],
                },
                {
                    id: 4,
                    name: "Design.fig",
                    icon: "/images/plain.png",
                    kind: "file",
                    fileType: "fig",
                    href: "https://converso.space",
                    position: "top-60 right-20",
                },
            ],
        },

        // ▶ Project 2 — My Trucker Diary
        {
            id: 2,
            name: "My Trucker Diary",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: 1,
                    name: "My Trucker Diary.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 right-10",
                    description: [
                        "My Trucker Diary is a native Android app for truck drivers to manage their work journeys — mileage, cargo, rest times, trip records, and driver dashboard with real-time status and journey counters.",
                        "Tech stack: Kotlin, Jetpack Compose (Material 3), MVVM, Koin, Google Play Services, Jetpack DataStore. Native Android — not React Native, not on the Play Store yet. Still in development.",
                    ],
                },
                {
                    id: 3,
                    name: "truck.png",
                    icon: "/images/truck.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/truck.png",
                },
            ],
        },

        // ▶ Project 3 — Cash Flow Management Tool
        {
            id: 3,
            name: "Cash Flow Management Tool",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Cash Flow Management Tool.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "A web application for tracking personal or small-business cash flow — income, expenses, categories, and visual summaries.",
                        "Tech stack: React, TypeScript, Node.js, PostgreSQL.",
                    ],
                },
                {
                    id: 3,
                    name: "budget.png",
                    icon: "/images/budget.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 left-80",
                    imageUrl: "/images/budget.png",
                },
            ],
        },

        // ▶ Project 4 — Shop Listly App
        {
            id: 4,
            name: "Shop Listly App",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-45 right-10",
            windowPosition: "top-[10vh] right-9",
            children: [
                {
                    id: 1,
                    name: "Shop Listly App.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Shop Listly is a native Android app I built for my mother, who always forgets what to buy. Offline-first shopping lists, no accounts, no sync — just local storage on the device.",
                        "Tech stack: Kotlin, Jetpack Compose, Material 3, Room database. Native Android, not React Native.",
                    ],
                },
                {
                    id: 3,
                    name: "shop-listly-app.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "",
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "",
        },
        {
            id: 3,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Full Stack Developer — Seixal, Portugal",
            image: "",
            description: [
                "Hey! I'm Alexsander 👋, a Full Stack developer building web and Android applications for own projects and freelance clients.",
                "I build websites, landing pages, web applications, and native Android apps — including booking and ordering systems for local businesses. That's what this portfolio links to when I prospect locally.",
                "Stack: TypeScript, React, Next.js, Tailwind CSS, Node.js, PostgreSQL, Supabase, Kotlin, Jetpack Compose, Android. AI-assisted: Claude Code, Codex, OpenCode.",
                "Outside of code, you'll find me tweaking layouts at 2AM, sipping overpriced coffee, or impulse-buying gadgets I absolutely convinced myself I needed 😅",
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Curriculo-Alexsander-PT.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
        },
        {
            id: 2,
            name: "Curriculo-Alexsander-EN.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    contact: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    resume: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    safari: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    photos: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    terminal: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    txtfile: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
    imgfile: {isOpen: false, zIndex: INITIAL_Z_INDEX, data: null},
};

export {INITIAL_Z_INDEX, WINDOW_CONFIG};