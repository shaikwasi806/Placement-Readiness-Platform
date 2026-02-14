
export const SKILL_CATEGORIES = {
    coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
    languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
    web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
    data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
    cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest']
};

export const extractSkills = (text) => {
    const extracted = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };
    const lowerText = text.toLowerCase();
    let foundAny = false;

    Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
        const found = skills.filter(skill => {
            const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (/[+#.]/.test(skill)) {
                const regex = new RegExp(`(?:^|\\s|\\/|\\,)${escapedSkill}(?:$|\\s|\\/|\\,)`, 'i');
                return regex.test(lowerText);
            }
            const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');
            return regex.test(lowerText);
        });
        if (found.length > 0) {
            extracted[category] = found;
            foundAny = true;
        }
    });

    if (!foundAny) {
        extracted.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    return extracted;
};

export const calculateBaseScore = (data) => {
    let score = 35;
    const { company, role, jdText, extractedSkills } = data;

    const categoryCount = Object.keys(extractedSkills).filter(cat => extractedSkills[cat].length > 0).length;
    score += Math.min(categoryCount * 5, 30);

    if (company?.trim()) score += 10;
    if (role?.trim()) score += 10;
    if (jdText?.length > 800) score += 10;

    return Math.min(score, 100);
};

export const getCompanyIntel = (companyName) => {
    const name = companyName?.toLowerCase() || "";
    const enterprises = ['amazon', 'google', 'meta', 'microsoft', 'apple', 'netflix', 'infosys', 'tcs', 'wipro', 'accenture', 'goldman sachs', 'jpmorgan', 'ibm', 'oracle', 'cognizant'];

    const isEnterprise = enterprises.some(e => name.includes(e));

    let industry = "Technology Services";
    if (name.includes("amazon") || name.includes("flipkart") || name.includes("walmart")) industry = "E-commerce";
    else if (name.includes("goldman") || name.includes("jpmorgan") || name.includes("visa") || name.includes("morgan stanley")) industry = "FinTech / Banking";
    else if (name.includes("google") || name.includes("meta") || name.includes("microsoft") || name.includes("apple")) industry = "Big Tech / Product";
    else if (name.includes("tcs") || name.includes("infosys") || name.includes("wipro") || name.includes("accenture")) industry = "IT Services";

    return {
        size: isEnterprise ? "Enterprise (2000+)" : "Startup (<200)",
        industry,
        focus: isEnterprise ? "Structured DSA + Core Fundamentals" : "Practical Problem Solving + Stack Depth",
        type: isEnterprise ? "enterprise" : "startup"
    };
};

export const generateRoundMapping = (intel, extractedSkills) => {
    const hasWeb = extractedSkills.web.length > 0;

    if (intel.type === "enterprise") {
        return [
            {
                roundTitle: "Round 1: Online Assessment",
                focusAreas: ["DSA", "Aptitude", "Logical Reasoning"],
                whyItMatters: "To filter large applicant pools based on logical and algorithmic speed."
            },
            {
                roundTitle: "Round 2: Technical Interview 1",
                focusAreas: ["Data Structures", "Algorithms", "Complexity Analysis"],
                whyItMatters: "Deep dive into problem-solving efficiency and edge case handling."
            },
            {
                roundTitle: "Round 3: Technical Interview 2",
                focusAreas: ["OS", "DBMS", "System Design"],
                whyItMatters: "Evaluating knowledge of horizontal scaling and core CS concepts."
            },
            {
                roundTitle: "Round 4: Bar Raiser / HR",
                focusAreas: ["Behavioral", "Culture Fit", "Leadership"],
                whyItMatters: "Ensuring long-term cultural alignment and communication maturity."
            }
        ];
    } else {
        return [
            {
                roundTitle: "Round 1: Practical Coding",
                focusAreas: hasWeb ? ["React/Node Logic", "Feature Implementation"] : ["Problem Solving", "Scripting"],
                whyItMatters: "Startups prioritize candidates who can ship functional code immediately."
            },
            {
                roundTitle: "Round 2: Architecture & Deep Dive",
                focusAreas: ["Tech Stack Nuances", "Performance", "Clean Code"],
                whyItMatters: "Ensures you understand the nuances of the primary tools used in-house."
            },
            {
                roundTitle: "Round 3: Culture & Ownership",
                focusAreas: ["Mindset", "Adaptability", "Growth"],
                whyItMatters: "Crucial for small teams to ensure you can thrive in high-paced environments."
            }
        ];
    }
};

export const generatePlan7Days = (extractedSkills) => {
    const hasWeb = extractedSkills.web.length > 0;
    const hasCore = extractedSkills.coreCS.length > 0;
    const hasData = extractedSkills.data.length > 0;

    return [
        {
            day: 'Day 1–2',
            focus: 'Basics + Core CS',
            tasks: [
                'Review OS concepts (Process vs Thread)',
                'DBMS fundamentals (Indexing/ACID)',
                'Networking basics (OSI Model)',
                'OOP principles in your primary language',
                hasCore ? `Deep dive into ${extractedSkills.coreCS[0]}` : 'General CS fundamentals revision'
            ]
        },
        {
            day: 'Day 3–4',
            focus: 'DSA + Coding Practice',
            tasks: [
                'Arrays & Strings (Two Pointers/Sliding Window)',
                'Linked Lists & Trees (BFS/DFS)',
                'Dynamic Programming basics',
                'LeetCode Medium practice (Top 50)',
                'Time and Space Complexity analysis'
            ]
        },
        {
            day: 'Day 5',
            focus: 'Project + Resume Alignment',
            tasks: [
                'Review your top 2 projects in detail',
                'Match JD keywords to your resume experience',
                hasWeb ? `Revise Frontend/Backend stack: ${extractedSkills.web.join(', ')}` : 'Architecture review of your projects',
                'Prepare for "Tell me about your project" question'
            ]
        },
        {
            day: 'Day 6',
            focus: 'Mock Interview Questions',
            tasks: [
                'Behavioral questions (STAR method)',
                'Technical mock test (60 mins)',
                'System design basics (Scalability/Load balancing)',
                hasData ? `Database design practice with ${extractedSkills.data[0]}` : 'General problem-solving mock'
            ]
        },
        {
            day: 'Day 7',
            focus: 'Revision + Weak Areas',
            tasks: [
                'Final review of notes',
                'Check weak areas found in Day 6 mock',
                'Company culture check',
                'Mindset grounding and confidence building'
            ]
        }
    ];
};

export const generateChecklist = (extractedSkills) => {
    const rounds = [
        {
            roundTitle: 'Round 1: Aptitude / Basics',
            items: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Pseudo-code decoding', 'Basic Syntax']
        },
        {
            roundTitle: 'Round 2: DSA + Core CS',
            items: ['Complexity Analysis', 'Sorting & Searching', 'System Design', 'Memory Management', 'Deadlocks']
        },
        {
            roundTitle: 'Round 3: Projects & Stack',
            items: ['Code re-usability', 'Version Control (Git)', 'Database normalization', 'Error Handling', 'Walkthrough']
        },
        {
            roundTitle: 'Round 4: Managerial / HR',
            items: ['Conflict resolution', 'Strength and Weakness', 'Why this company?', 'Long term goals', 'STAR Scenarios']
        }
    ];

    if (extractedSkills.languages.length > 0) rounds[1].items.push(`Advanced ${extractedSkills.languages[0]}`);
    if (extractedSkills.web.length > 0) rounds[2].items.push(`${extractedSkills.web[0]} Lifecycle`);
    if (extractedSkills.testing.length > 0) rounds[2].items.push(`Testing with ${extractedSkills.testing[0]}`);

    return rounds;
};

export const generateQuestions = (extractedSkills) => {
    const questions = [];
    const skillList = Object.values(extractedSkills).flat();

    const skillQuestions = {
        'SQL': 'Explain indexing and when it helps.',
        'React': 'Explain state management options in React.',
        'DSA': 'How would you optimize search in sorted data?',
        'DBMS': 'What is ACID property in database?',
        'Java': 'Explain JVM architecture and platform independence.',
        'Node.js': 'Explain the event loop in Node.js.',
        'Docker': 'Difference between a container and an image?',
        'Python': 'What are decorators and how are they used?',
        'JavaScript': 'Explain closures and their use cases.',
        'OOP': 'Explain Polymorphism with a real-world example.',
        'Networks': 'Explain the 3-way handshake in TCP/IP.',
        'OS': 'What is a deadlock and how can it be prevented?',
        'MongoDB': 'When would you use NoSQL over SQL?',
        'AWS': 'Explain Difference between S3 and EBS.',
        'Git': 'Explain the difference between git merge and git rebase.',
        'TypeScript': 'What are the benefits of using interfaces over types?',
        'Next.js': 'Compare SSR, SSG, and ISR in Next.js.',
        'Express': 'Explain middleware in Express.',
        'REST': 'What are the key constraints of REST architecture?',
        'GraphQL': 'What problem does GraphQL solve over REST?',
        'Redis': 'Explain different eviction policies in Redis.'
    };

    skillList.forEach(skill => {
        if (skillQuestions[skill]) questions.push(skillQuestions[skill]);
    });

    const defaultQuestions = [
        "Tell me about your most challenging technical project.",
        "How do you handle technical disagreements in a team?",
        "What is your approach to learning a new technology?",
        "Explain the SDLC lifecycle.",
        "Monolithic vs Microservices: Which one to choose?",
        "What is your debugging process?",
        "How do you ensure code quality?",
        "Explain Web Vitals.",
        "Difference between shallow and deep copy?",
        "How does a browser render a webpage?"
    ];

    let i = 0;
    while (questions.length < 10 && i < defaultQuestions.length) {
        if (!questions.includes(defaultQuestions[i])) questions.push(defaultQuestions[i]);
        i++;
    }

    return questions.slice(0, 10);
};

export const saveToHistory = (entry) => {
    const history = getHistory();
    history.unshift(entry);
    localStorage.setItem('placement_history', JSON.stringify(history));
};

export const getHistory = () => {
    try {
        const raw = localStorage.getItem('placement_history');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(item => item && typeof item === 'object' && item.id);
    } catch (e) {
        console.error("History corruption detected", e);
        return [];
    }
};

