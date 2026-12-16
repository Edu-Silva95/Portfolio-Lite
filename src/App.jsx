import "./App.css";
import { useState, useEffect } from "react";
import heroImage from "./assets/Photo.png";
import portfolioOSImage from "./assets/portfolioOS.png";
import shopListyImage from "./assets/shoplisty.png";
import expenseCategorizerImage from "./assets/ExpenseCategorizer.png";
import chefieImage from "./assets/Chefie.png";
import resumePdf from "./assets/CV_Eduardo_Malta_Silva_2026.pdf";

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.58-.29-5.3-1.29-5.3-5.74 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.16 1.19a10.94 10.94 0 0 1 5.76 0c2.2-1.5 3.16-1.19 3.16-1.19.63 1.6.23 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.46-2.72 5.45-5.31 5.74.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 3h7v7m0-7L10 14" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function ProjectLink({ href, type }) {
  const isLive = type === "live";

  return (
    <a
      className="project-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {isLive ? <ExternalLinkIcon /> : <GitHubIcon />}
      <span>{isLive ? "Live" : "Repo"}</span>
    </a>
  );
}

function scrollDown() {
  document.getElementById("about")?.scrollIntoView({
    behavior: "smooth",
  });
}

function scrollToSection(event) {
  event.preventDefault();
  document.getElementById(event.currentTarget.hash.slice(1))?.scrollIntoView({
    behavior: "smooth",
  });
}

function App() {
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const aboutSection = document.getElementById("about");

      if (aboutSection) {
        const aboutPosition = aboutSection.offsetTop;

        setShowScrollUp(window.scrollY >= aboutPosition);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function ScrollUp() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleNavClick(event) {
    if (event.currentTarget.hash) {
      scrollToSection(event);
    }

    setIsNavOpen(false);
  }

  return (
    <main className="content-sheet">
      <nav
        className={`nav${isNavOpen ? " nav-open" : ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsNavOpen(false);
          }
        }}
      >
        <span className="nav-brand">Eduardo Malta Silva</span>
        <button
          className="nav-toggle"
          type="button"
          aria-label={isNavOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isNavOpen}
          aria-controls="site-navigation"
          onClick={() => setIsNavOpen((open) => !open)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
        <ul id="site-navigation">
          <li>
            <a href="#about" onClick={handleNavClick}>
              About
            </a>
          </li>
          <li>
            <a href="#skills-title" onClick={handleNavClick}>
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" onClick={handleNavClick}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contacts" onClick={handleNavClick}>
              Contact
            </a>
          </li>
          <li>
            <a
              href={resumePdf}
              download="Eduardo_Malta_Silva_CV.pdf"
              onClick={handleNavClick}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
      <section className="top-section">
        <div className="hero-content">
          <div className="hero-text">
            <h3>Hello! I am</h3>
            <h3 id="name">Eduardo Malta Silva</h3>
            <h3 id="title">Frontend Developer / UI/UX Designer</h3>
            <p>
              I am a passioate frontend developer based in Porto, Portugal,
              currently taking my post graduation course in Web Design. I have
              completed several projects in React, Next.js, and other frontend
              technologies. I am always eager to learn new skills and improve my
              craft. I have a strong interest in UI/UX design and enjoy creating
              user-friendly interfaces that provide a seamless user experience.
              I am also a team player and enjoy collaborating with other
              developers and designers to create high-quality products.
            </p>
            <a
              id="resume-btn"
              href={resumePdf}
              download="Eduardo_Malta_Silva_CV.pdf"
            >
              Get my resume
            </a>
          </div>
          <div className="top-section-image">
            <div className="image-frame">
              <img src={heroImage} alt="Image of myself" />
            </div>
          </div>
        </div>
      </section>
      <div className="ScrollDownContainer">
        <button
          id="scrollDownBtn"
          onClick={scrollDown}
          aria-label="Scroll down to About"
        >
          <svg aria-hidden="true" viewBox="0 0 32 48" fill="none">
            <rect x="5" y="2" width="22" height="32" rx="11" />
            <path className="mouse-wheel" d="M16 10v8" />
            <path d="m11 42 5 5 5-5" />
          </svg>
          <span>Scroll down</span>
        </button>
      </div>
      <section className="center-section" id="about">
        <h2 id="about-title">About My</h2>
        <div className="about-me">
          <div className="about-card">
            <h3>Past</h3>
            <p>
              I come from another background, having a degree in Hospitality
              Management. However, I have always been passionate about
              technology and design, which led me to pursue a career in frontend
              development. I have completed an intensive bootcamp in web
              development, where I gained hands-on experience in building web
              applications using modern frontend technologies. Completed several
              online courses and tutorials to further enhance my skills in
              frontend development and UI/UX design, as well as many personal
              projects to apply my knowledge and improve my skills, having now
              hundred of hours of coding experience.
            </p>
          </div>

          <div className="about-card">
            <h3>Present</h3>
            <p>
              Currently, I am a Web Design post graduate student, focusing on
              enhancing my skills in both frontend development and UI/UX design.
              I am actively seeking opportunities to work on real-world projects
              and collaborate with other developers and designers. I am also
              exploring new technologies and frameworks to stay up-to-date with
              the latest trends in frontend development and UI/UX design.
            </p>
          </div>

          <div className="about-card">
            <h3>Future</h3>
            <p>
              Looking ahead, I aim to continue growing as a frontend developer
              and UI/UX designer, taking on more challenging projects and
              contributing to innovative solutions. I am excited about the
              future of programing and the endless oportunities it presents for
              the field and aim to make meaningful contributions to the
              industry.
            </p>
          </div>
        </div>

        <h1 id="skills-title">Skills</h1>
        <h2 className="center-section h2">Frontend</h2>
        <ul>
          <li>HTML</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>Next.js</li>
        </ul>

        <h2 className="center-section h2">Backend</h2>
        <ul>
          <li>Node.js</li>
          <li>Express</li>
          <li>Ruby on Rails</li>
          <li>PostgreSQL</li>
        </ul>

        <h2 className="center-section h2">Styling & Design</h2>
        <ul>
          <li>CSS</li>
          <li>SCSS</li>
          <li>Tailwind CSS</li>
          <li>Figma</li>
        </ul>

        <h2 className="center-section h2">Miscellaneous</h2>
        <ul>
          <li>Webpack</li>
          <li>UI/UX design processes</li>
          <li>Rest APIs</li>
          <li>Responsive Design</li>
        </ul>
      </section>

      <section className="projects-section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <div className="project-image">
            <img src={portfolioOSImage} alt="Portfolio OS screenshot" />
          </div>

          <div className="project-content">
            <h3>Portfolio OS</h3>
            <p>
              <span className="project-tech-label">Made with:</span>{" "}
              <span className="project-tech-list">
                React, Tailwind CSS, HTML, js-dos
              </span>
            </p>
            <p>
              A Windows(OS)-like portfolio, made with React and Tailwind CSS. It
              features draggable windows, a taskbar, file management, a built-in
              browser, playable DOOM freeware game, Chrome Dino game, start menu
              and many more.
            </p>

            <ProjectLink href="https://eduardomaltasilva.com" type="live" />
            <ProjectLink
              href="https://github.com/Edu-Silva95/Portfolio"
              type="repo"
            />
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src={shopListyImage} alt="ShopListy screenshot" />
          </div>

          <div className="project-content">
            <h3>ShopListy</h3>
            <p>
              <span className="project-tech-label">Made with:</span>{" "}
              <span className="project-tech-list">
                Ruby on Rails, HTML, SCSS, PostgreSQL, JavaScript
              </span>
            </p>
            <p>
              A web application that allows users to create and manage shopping
              lists, add and remove items, manage profiles, connect with friends
              and share lists.
            </p>

            <ProjectLink href="https://shoplisty.space" type="live" />
            <ProjectLink
              href="https://github.com/Edu-Silva95/ShopListy"
              type="repo"
            />
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img
              src={expenseCategorizerImage}
              alt="Smart Expense Categorizer screenshot"
            />
          </div>

          <div className="project-content">
            <h3>Smart Expense Categorizer (AI)</h3>
            <p>
              <span className="project-tech-label">Made with:</span>{" "}
              <span className="project-tech-list">
                React, TypeScript, Express, PostgreSQL, Node.js, Vite and Groq
                API
              </span>
            </p>
            <p>
              An AI-powered personal finance application that automatically
              categorizes expenses, explains its predictions, and provides an
              overview of spending habits.
            </p>

            <ProjectLink
              href="https://github.com/Edu-Silva95/AI-Expense-Categorization"
              type="repo"
            />
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src={chefieImage} alt="Chefie Webapp screenshot" />
          </div>

          <div className="project-content">
            <h3>Chefie</h3>
            <p>
              <span className="project-tech-label">Made with:</span>{" "}
              <span className="project-tech-list">
                Ruby on Rails, HTML, SCSS, JavaScript
              </span>
            </p>
            <p>
              It's a recipe web-site where people can create an account, share
              recipes, share videos/courses teaching recipes. Many features
              included, here are a few: Create Account, change password, delete
              account. Like functionality. Comment functionality. Share recipes
              and video/courses which can also be deleted by the user that made
              the post. Report functionality. Change the user picture. Feed
              system. Topics/Discussions. Favorite fucntionality. Search
              functionality.
            </p>

            <ProjectLink
              href="https://chefie-dry-sound-571.fly.dev/"
              type="live"
            />
            <ProjectLink
              href="https://github.com/Edu-Silva95/Chefie"
              type="repo"
            />
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img alt="Chefie Webapp screenshot" />
          </div>

          <div className="project-content">
            <h3>ScamStop</h3>
            <p>
              <span className="project-tech-label">Made with:</span>{" "}
              <span className="project-tech-list">
                React, Node.js, CSS, Vite
              </span>
            </p>
            <p>
              Scans message text for suspicious links using heuristics, brand
              lookalike detection, and Postgres-backed threat‑intel
              (URLHaus/PhishTank) to flag malicious or impersonating URLs. Easy
              to run locally with a React/Vite frontend and Node/Express
              backend.
            </p>

            <ProjectLink
              href="https://github.com/Edu-Silva95/ScamStop"
              type="repo"
            />
          </div>
        </div>
      </section>
      <ul className="contact-links" id="contacts">
        <li>
          <a href="mailto:joaomalta4@hotmail.com">Email</a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/joão-eduardo-malta-silva"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://github.com/Edu-Silva95"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </li>
        <li>
          <a href={resumePdf} download="Eduardo_Malta_Silva_CV.pdf">
            Resume
          </a>
        </li>
      </ul>
      <footer className="footer">
        © 2026 Eduardo Malta Silva. All rights reserved.
      </footer>
      {showScrollUp && (
        <button
          className="ScrollUpButton"
          onClick={ScrollUp}
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </button>
      )}
    </main>
  );
}

export default App;
