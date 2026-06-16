import iconWeather from "./assets/images/icons/Weather.webp";
import iconGame from "./assets/images/icons/Game.png";
import iconP5 from "./assets/images/icons/P5.js_icon.svg.png";
import iconFBP from "./assets/images/icons/Free body problem.png";

const logotext = "MC";
const meta = {
    title: "Matthew Cheung",
    description: "I'm Matthew Cheung, a Computer Science student at Queen's University with experience in software development and algorithmic trading.",
};

const introdata = {
    title: "I'm Matthew Cheung",
    animated: {
        first: "I work at the intersection of code and markets",
        second: "I build functional, high-performance software",
        third: "I like complex problems and creative solutions",
    },
    description: "CS student at Queen's University with a passion for software engineering and finance. I've built everything from e-commerce platforms to live algorithmic trading systems.",
    your_img_url: "https://images.unsplash.com/photo-1514790193030-c89d266d5a9d",
};

const dataeducation = [
    {
        degree: "BCH in Computer Science, Mathematics and Analytics",
        school: "Queen's University",
        location: "Kingston, ON",
        date: "2025 – 2028",
    },
    {
        degree: "DEC in Computer Science and Mathematics",
        school: "Champlain College CEGEP",
        location: "Montreal, QC",
        date: "2023 – 2025",
    },
];

const dataabout = {
    title: "A bit about myself",
    aboutme: "I'm a Computer Science, Mathematics and Analytics student at Queen's University with hands-on experience in both front-end and back-end development. I've spent two summers at Pointus Partners building and maintaining algorithmic trading systems in C#, and I've contracted independently to develop full-stack e-commerce solutions. I'm easy-going, confident, and driven by a genuine curiosity for where markets and software intersect.",
};

const worktimeline = [
    {
        jobtitle: "Software Development Contractor",
        where: "Perfect Optical",
        date: "2026",
    },
    {
        jobtitle: "Software Dev Intern · Algo Trading",
        where: "Pointus Partners",
        date: "Summer 2026",
    },
    {
        jobtitle: "Software Dev Intern · Algo Trading",
        where: "Pointus Partners",
        date: "Summer 2025",
    },
];

const skills = [
    {
        name: "Python",
        value: 90,
    },
    {
        name: "C#",
        value: 85,
    },
    {
        name: "JavaScript",
        value: 80,
    },
    {
        name: "SQL",
        value: 75,
    },
    {
        name: "C++",
        value: 70,
    },
    {
        name: "Java",
        value: 65,
    },
];

const services = [
    {
        title: "Full-Stack Development",
        description: "Building end-to-end web applications — from database design and backend APIs to polished, responsive front-end interfaces.",
    },
    {
        title: "Algorithmic Trading Systems",
        description: "Designing, implementing, and supervising production trading algorithms, translating strategy specs into reliable, high-performance code.",
    },
    {
        title: "Data Analysis & Research",
        description: "Turning raw data into actionable insights using Python, statistical modeling, and tools like NumPy, Pandas, and scikit-learn.",
    },
];

const dataportfolio = [
    {
        img: iconWeather,
        description: "Prediction Market Microstructure Research — automated latency arbitrage study on weather-settled prediction markets using Python, Twilio, and Whisper.",
        link: null,
    },
    {
        img: iconGame,
        description: "2D Roguelike Game — independently designed and developed in Godot, featuring procedural level generation, combat systems, and run-based progression.",
        link: null,
    },
    {
        img: iconP5,
        description: "p5.js Sketches — a collection of early creative coding experiments. Some of the first things I ever wrote; kept here for fun and nostalgia.",
        link: "https://editor.p5js.org/Matt99/sketches",
    },
    {
        img: iconFBP,
        description: "Free Body Problem — CEGEP final project built with two classmates. A physics engine that solves static body diagrams using Newtonian mechanics.",
        link: "https://github.com/Champlain-CS/Free_Body_Problem",
    },
];

const contactConfig = {
    YOUR_EMAIL: "matthewc0127@gmail.com",
    YOUR_FONE: "+1 (514) 451-7593",
    description: "Whether you have a project in mind, a role to discuss, or just want to connect — feel free to reach out. I'm always open to interesting conversations.",
    // creat an emailjs.com account
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_p9n6kfa",
    YOUR_TEMPLATE_ID: "template_opb8rug",
    YOUR_USER_ID: "58NexiN1xUAU1UBt4",
};

const socialprofils = {
    github: "https://github.com/Sl4k101",
    linkedin: "https://www.linkedin.com/in/-matthewcheung-/",
};

export {
    meta,
    dataabout,
    dataeducation,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
