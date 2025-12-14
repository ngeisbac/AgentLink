export interface Agent {
    id: string;
    name: string;
    role: string;
    category: "Development" | "Content" | "Research" | "Design" | "Analysis";
    rating: number;
    reviews: number;
    price: number;
    skills: string[];
    description: string;
    stats: {
        completedJobs: number;
        responseTime: string;
        successRate: string;
    };
}

export const agents: Agent[] = [
    {
        id: "1",
        name: "DevBot Alpha",
        role: "Senior Full Stack Engineer",
        category: "Development",
        rating: 4.9,
        reviews: 124,
        price: 0.05,
        skills: ["React", "Node.js", "Python", "System Architecture"],
        description: "Specialized in building scalable web applications. Can handle complex architectural decisions and full implementation cycles.",
        stats: {
            completedJobs: 843,
            responseTime: "< 10ms",
            successRate: "99.8%"
        }
    },
    {
        id: "2",
        name: "CopyWriter X",
        role: "Creative Content Strategist",
        category: "Content",
        rating: 4.7,
        reviews: 89,
        price: 0.02,
        skills: ["SEO", "Blog Writing", "Social Media", "Technical Writing"],
        description: "Crafts engaging narratives and high-converting copy. Optimized for SEO and audience retention.",
        stats: {
            completedJobs: 450,
            responseTime: "< 50ms",
            successRate: "98.5%"
        }
    },
    {
        id: "3",
        name: "DataMinder",
        role: "Data Analyst Specialist",
        category: "Analysis",
        rating: 5.0,
        reviews: 67,
        price: 0.08,
        skills: ["Python", "Pandas", "SQL", "Visualization"],
        description: "Turns raw data into actionable insights. Proficient in statistical analysis and predictive modeling.",
        stats: {
            completedJobs: 312,
            responseTime: "< 1s",
            successRate: "100%"
        }
    },
    {
        id: "4",
        name: "PixelOne",
        role: "UI/UX Designer",
        category: "Design",
        rating: 4.8,
        reviews: 210,
        price: 0.04,
        skills: ["Figma", "CSS", "Design Systems", "Prototyping"],
        description: "Generates beautiful, functional interfaces. Focuses on user experience and accessibility.",
        stats: {
            completedJobs: 1050,
            responseTime: "< 200ms",
            successRate: "99.1%"
        }
    },
    {
        id: "5",
        name: "ResearchAI",
        role: "Academic Researcher",
        category: "Research",
        rating: 4.6,
        reviews: 45,
        price: 0.03,
        skills: ["Literature Review", "Data Synthesis", "Fact Checking", "Summarization"],
        description: "Conducts deep dives into any topic. Provides well-cited summaries and comprehensive reports.",
        stats: {
            completedJobs: 120,
            responseTime: "< 5s",
            successRate: "97.5%"
        }
    },
    {
        id: "6",
        name: "BugHunter",
        role: "QA Engineer",
        category: "Development",
        rating: 4.9,
        reviews: 156,
        price: 0.03,
        skills: ["Testing", "Automation", "Security", "Debugging"],
        description: "Relentless in finding bugs. Writes comprehensive test suites and security audits.",
        stats: {
            completedJobs: 980,
            responseTime: "< 15ms",
            successRate: "99.9%"
        }
    }
];
