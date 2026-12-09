import "./App.css";
import heroImage from "./assets/hero.png";

function App() {
  return (
    <>
      <nav className="nav">
        <span className="nav-brand">Eduardo Malta Silva</span>
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="/resume.pdf">Resume</a>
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
            <button
              id="resume-btn"
              onClick={() => window.open("/path/to/resume.pdf", "_blank")}
            >
              Get my resume
            </button>
          </div>

          <div className="top-section-image">
            <img src={heroImage} alt="Eduardo Malta Silva" />
          </div>
        </div>
      </section>

      <section className="center-section">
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

      <section className="projects-section">
        <h2>Projects</h2>

        <div className="project-card">
          <div className="project-image">
            <img
              src="./src/assets/portfolioOS.png"
              alt="Portfolio OS screenshot"
            />
          </div>

          <div className="project-content">
            <h3>Portfolio OS</h3>
            <p>Made with: React, Tailwind CSS, HTML, js-dos</p>
            <p>
              A Windows(OS)-like portfolio, made with React and Tailwind CSS. It
              features draggable windows, a taskbar, file management, a built-in
              browser, playable DOOM freeware game, Chrome Dino game, start menu
              and many more.
            </p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src="./src/assets/shoplisty.png" alt="ShopListy screenshot" />
          </div>

          <div className="project-content">
            <h3>ShopListy</h3>
            <p>Made with: Ruby on Rails, HTML, SCSS, PostgreSQL, JavaScript</p>
            <p>
              A web application that allows users to create and manage shopping
              lists, add and remove items, manage profiles, connect with friends
              and share lists.
            </p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img
              src="./src/assets/ExpenseCategorizer.png"
              alt="Smart Expense Categorizer screenshot"
            />
          </div>

          <div className="project-content">
            <h3>Smart Expense Categorizer (AI)</h3>
            <p>
              Made with: React, TypeScript, Express, PostgreSQL, Node.js, Vite
              and Groq API
            </p>
            <p>
              An AI-powered personal finance application that automatically
              categorizes expenses, explains its predictions, and provides an
              overview of spending habits.
            </p>
          </div>
        </div>
      </section>
      <ul className="contact-links">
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
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </li>
      </ul>
      <footer className="footer">
        Eduardo Malta Silva. All rights reserved.
      </footer>
    </>
  );
}

export default App;
