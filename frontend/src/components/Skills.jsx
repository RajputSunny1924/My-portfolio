import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiFastapi,
  SiMysql,
  SiSqlalchemy,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiOllama,
  SiSocketdotio,
} from "react-icons/si";

import {
  FaCss3Alt,
  FaCode,
  FaRobot,
  FaMicrosoft,
  FaGlobe,
  FaLaptopCode,
  FaCogs,
} from "react-icons/fa";
const skillGroups = [
  {
    title: "Programming Languages",
    description: "Languages I use to develop applications.",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    ],
  },
  {
    title: "Frameworks & Development",
    description: "Tools for frontend and backend development.",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "REST APIs", icon: null },
      { name: "WebSockets", icon: SiSocketdotio, color: "#FFFFFF" },
    ],
  },
  {
    title: "Database & Backend",
    description: "Database management and backend technologies.",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#FFFFFF" },
    ],
  },
  {
    title: "Developer Tools",
    description: "Tools for development and version control.",
    skills: [
      { name: "VS Code", icon: FaMicrosoft, color: "#007ACC" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
  {
    title: "AI Tools & Workflow",
    description: "AI tools used in my development workflow.",
    skills: [
      { name: "ChatGPT", icon: FaCss3Alt, color: "#74AA9C" },
      { name: "Google Gemini", icon: SiGooglegemini, color: "#8E75FF" },
      { name: "Ollama", icon: SiOllama, color: "#FFFFFF" },
      { name: "Antigravity", icon: null },
    ],
  },
];

const strengths = [
  {
    icon: "◎",
    title: "Problem Solving",
    description:
      "Understanding project requirements and breaking complex problems into practical, maintainable solutions.",
  },
  {
    icon: "✳",
    title: "Requirement-Based Development",
    description:
      "Choosing suitable technologies and development approaches based on each project's actual needs.",
  },
  {
    icon: "◇",
    title: "Clean & Maintainable Code",
    description:
      "Writing structured, organized code that is easier to understand, maintain and improve.",
  },
  {
    icon: "↗",
    title: "Continuous Improvement",
    description:
      "Applying hands-on learning and practical experience to improve development quality and technical skills.",
  },
];

function Skills() {
  return (
    <section className="skills-section" aria-labelledby="skills-title">
      {/* TECHNICAL STACK */}

      <div className="skills-heading" data-reveal>
        <span className="section-eyebrow">TECHNICAL STACK / 01</span>

        <h2 id="skills-title">
          Technologies I <span>Work With.</span>
        </h2>

        <p>
          A collection of technologies, frameworks and tools I use to design,
          develop and build modern web applications.
        </p>
      </div>

      {/* TECHNOLOGY ICON GRID */}

      <div className="skills-grid tech-icon-grid">
        {skillGroups.map((group, index) => (
          <article
            className="tech-category"
            key={group.title}
            data-reveal
            style={{ "--skill-index": index }}>
            <div className="tech-category-heading">
              <span className="tech-stack-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
            </div>

            <div className="tech-icons">
              {group.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div
                    className="tech-icon-item"
                    key={skill.name}
                    title={skill.name}>
                    {Icon && (
                      <Icon
                        className="tech-brand-icon"
                        style={{ color: skill.color }}
                        aria-hidden="true"
                      />
                    )}

                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      {/* DEVELOPMENT EXPERTISE */}

      <div className="development-focus" data-reveal>
        <div>
          <span className="section-eyebrow">DEVELOPMENT EXPERTISE / 02</span>

          <h2>
            What I <span>Build.</span>
          </h2>
        </div>

        <div className="focus-tags">
          <span>Frontend Development</span>
          <span>Backend Development</span>
          <span>Full Stack Web Applications</span>
          <span>REST API Development</span>
          <span>Database Integration</span>
          <span>Authentication Systems</span>
          <span>Real-Time Applications</span>
          <span>AI Integration</span>
        </div>
      </div>

      {/* DEVELOPMENT APPROACH */}

      <div className="strengths-section">
        <div className="skills-heading" data-reveal>
          <span className="section-eyebrow">MY APPROACH / 03</span>

          <h2>
            Beyond the <span>Code.</span>
          </h2>

          <p>
            Effective web development starts with understanding the problem. I
            focus on clear requirements, practical solutions and maintainable
            development.
          </p>
        </div>
        <div className="service-highlights">
          <div className="service-highlight">
            <FaGlobe />
            <span>Business Websites</span>
          </div>

          <div className="service-highlight">
            <FaLaptopCode />
            <span>Custom Web Applications</span>
          </div>

          <div className="service-highlight">
            <FaCogs />
            <span>Workflow Automation</span>
          </div>
        </div>

        <div className="about-strengths">
          {strengths.map((item, index) => (
            <article
              className="strength-card"
              key={item.title}
              data-reveal
              style={{ "--skill-index": index }}>
              <div className="strength-icon" aria-hidden="true">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
