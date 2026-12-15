import Skills from "./Skills";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* SECTION HEADING */}
        <div className="about-heading" data-reveal>
          <span className="section-eyebrow">GET TO KNOW ME</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            I'm Sunny Singh Rajput, a freelance Full Stack Developer based in
            Mumbai, India. I build modern websites and custom web applications
            that help businesses grow and simplify their digital workflows.
          </p>
        </div>

        {/* ABOUT CONTENT */}
        <div className="about-main" data-reveal>
          {/* BACKGROUND IMAGE */}
          <div className="about-bg-image"></div>

          {/* DARK OVERLAY */}
          <div className="about-overlay"></div>

          {/* CONTENT */}
          <div className="about-content">
            <div className="about-copy">
              <span className="about-intro-label">WHO I AM</span>

              <h3>
                Building digital solutions,
                <span>
                  {" "}
                  with a focus on quality, functionality and real-world needs.
                </span>
              </h3>

              <p>
                I'm a freelance Full Stack Developer based in Mumbai, India,
                focused on creating modern websites and custom web applications.
                My goal is to help businesses establish a strong online presence
                and simplify their digital workflows through practical
                technology solutions.
              </p>

              <p>
                On the frontend, I work with React, JavaScript and CSS. On the
                backend, I use Python, FastAPI, MySQL and SQLAlchemy to develop
                APIs, application logic and database-driven features.
              </p>

              {/* TECHNOLOGIES */}
              <div className="about-tech-stack">
                {["React", "JavaScript", "Python", "FastAPI", "MySQL"].map(
                  (tech) => (
                    <div className="about-tech-item" key={tech}>
                      {tech}
                    </div>
                  ),
                )}
              </div>

              {/* HIGHLIGHTS */}
              <div className="about-highlights">
                <div className="about-highlight">
                  <span className="highlight-icon">{"</>"}</span>
                  <div>
                    <h4>Clean Code</h4>
                    <p>Maintainable development.</p>
                  </div>
                </div>

                <div className="about-highlight">
                  <span className="highlight-icon">↗</span>
                  <div>
                    <h4>Practical Solutions</h4>
                    <p>Built around real needs.</p>
                  </div>
                </div>

                <div className="about-highlight">
                  <span className="highlight-icon">◇</span>
                  <div>
                    <h4>Client Focus</h4>
                    <p>Quality and reliability.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SKILLS */}
        <Skills />
      </div>
    </section>
  );
}

export default About;
