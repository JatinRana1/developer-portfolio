import "server-only";

type Role = {
  company: string;
  title: string;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  contributions: [string, string][];
  tools: string[];
  promotion?: string;
  recognition?: string;
};

type Profile = {
  name: string;
  title: string;
  location: string;
  careerIntroduction: string;
  headline: string;
  summary: string;
  work: string;
  projects: string;
  interests: string;
  learning: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePath?: `/${string}.pdf`;
  photo?: { src: `/${string}`; width: number; height: number };
  availability?: string;
  development: Role[];
  earlier: Role[];
  education: { institution: string; degree: string; details: string }[];
  domains: { name: string; skills: string[] }[];
};

const location = "Delhi, India";
const experience = "2+ years";

export const profile: Profile = {
  name: "Jatin Rana",
  title: "Full Stack Developer",
  location,
  careerIntroduction: `I’ve spent ${experience} building business applications, from student sign-up and course administration to tools for managing companies and teams.`,
  headline: "I build the tools teams use to run their business.",
  summary: `I have ${experience} of experience building PHP applications with CodeIgniter 3 and MySQL. I also turn Figma designs into responsive interfaces and manage AWS infrastructure.`,
  work: "My work spans education and enterprise management. I’ve connected lead forms to a CRM, built account recovery flows and developed tools for scheduling meetings and managing teams.",
  projects: "StockFlow brings together Laravel, MySQL transactions and local testing with Docker and Laravel Sail. This portfolio uses React and Next.js.",
  interests: "I’m interested in how a decision in the database shapes the experience on screen. Who can change a record? What happens if someone submits a form twice? Can a team trace a number on a dashboard back to its source?",
  learning: "I’m deepening my Laravel practice and exploring AI with Python, focusing on text classification and how to evaluate a model’s predictions.",
  email: "jatinrana120@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/jatinrana1/",
  githubUrl: "https://github.com/JatinRana1",
  resumePath: "/resume.pdf",
  development: [
    {
      company: "Edith Robotics Pvt. Ltd.",
      title: "Junior Developer",
      start: "December 2025",
      end: null,
      location: "Remote",
      summary: "Built and maintained an enterprise management system that brings multiple companies and their operations into one application.",
      contributions: [
        ["Company operations", "Built a CEO dashboard for managing companies, departments and teams, scheduling meetings and keeping notes. Added role-based access to these workflows."],
        ["Employee management", "Developed modules for employee profiles, health records, calendar scheduling and journey tracking."],
        ["Database architecture", "Designed the MySQL schema and reworked backend modules to make them easier to maintain."],
      ],
      tools: ["PHP", "CodeIgniter 3", "MySQL"],
    },
    {
      company: "Basix Education Pvt. Ltd.",
      title: "Full Stack Developer",
      promotion: "Promoted from Intern to Full Stack Developer",
      start: "June 2024",
      end: "November 2025",
      location,
      summary: "Developed and maintained an education platform reported to serve 100,000+ monthly users.",
      contributions: [
        ["Platform engineering", "Worked with designers and marketing teams on responsive pages. Built administration tools for students, courses, batches, study materials, mock tests and academic content."],
        ["Authentication and integrations", "Used BULK SMS INDIA for one-time passwords during sign-up, login and account recovery. Connected lead forms and application databases to Zoho CRM and integrated SendGrid for transactional email, reminders and notifications."],
        ["Internal tools", "Built a resource manager supporting multiple file formats, a URL shortener, article analytics and dashboards for mock test performance. Collaborated with company leadership and teams across the business."],
        ["Cloud infrastructure", "Deployed and managed the application on AWS using EC2, S3, CloudFront, Route 53 and Application Load Balancer."],
      ],
      tools: ["PHP", "CodeIgniter 3", "MySQL", "JavaScript", "jQuery", "AWS", "REST APIs"],
    },
  ],
  earlier: [{
    company: "Handy Online Solution Pvt. Ltd. (OnGrid)",
    title: "Data Analyst – I",
    start: "July 2021",
    end: "May 2023",
    location: "Gurugram, India",
    summary: "Processed employee verification data, cleaned records in Excel and reported on verification status.",
    recognition: "Received Star of the Month recognition twice.",
    contributions: [],
    tools: ["Excel"],
  }],
  education: [
    { institution: "Manipal University Jaipur", degree: "Master of Computer Applications", details: "2026 – Present · Pursuing" },
    { institution: "Manipal University Jaipur", degree: "Bachelor of Computer Applications", details: "Completed 2026 · 76.2%" },
  ],
  domains: [
    { name: "Backend engineering", skills: ["PHP", "CodeIgniter 3", "Laravel", "Node.js", "REST APIs", "MVC architecture", "Authentication and authorization"] },
    { name: "Frontend development", skills: ["JavaScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "jQuery", "AJAX"] },
    { name: "Database engineering", skills: ["MySQL", "SQL", "Database design", "Transactions", "Data management"] },
    { name: "Cloud and infrastructure", skills: ["AWS EC2", "AWS S3", "AWS CloudFront", "AWS Route 53", "Application Load Balancer", "Linux", "Ubuntu", "Git", "GitHub", "Docker", "Laravel Sail"] },
    { name: "API integrations", skills: ["Zoho CRM", "SendGrid", "BULK SMS INDIA", "REST API integration"] },
    { name: "AI and machine learning", skills: ["Python", "Text classification", "Model evaluation"] },
  ],
};
