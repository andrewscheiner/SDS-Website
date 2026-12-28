import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <header className="header">
        <a href="#home" className="logo-area">
          <img
            src="/logo.png"
            alt="Scheiner Digital Solutions"
            className="logo"
          />
          <span className="brand">Scheiner Digital Solutions</span>
        </a>

        <nav className="nav">
          {/* <a href="#home">Home</a> */}
          <a href="#services">Products</a>
          <a href="#about">About</a>
          <a href="mailto:scheinerdigitalsolutions@gmail.com?subject=Business%20Inquiry" className="nav-contact">
            Contact
          </a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">SCHEINER DIGITAL SOLUTIONS</p>

            <h1>
              Digital solutions
              <br />
              built for <span>real impact.</span>
            </h1>

            <p className="hero-description">
              Practical digital products and experiences built for education,
              sports, and beyond.
            </p>

            <div className="hero-actions">
              <a href="#services" className="button button-primary">
                Explore our products
                <span aria-hidden="true">→</span>
              </a>

              <a href="#about" className="button button-secondary">
                About SDS
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="logo-glow"></div>

            <img
              src="/logo.png"
              alt="Scheiner Digital Solutions Logo"
              className="hero-logo"
            />
          </div>
        </div>

        <div className="hero-categories">
          <span>EDUCATION</span>
          <span className="category-dot"></span>
          <span>SPORTS</span>
          <span className="category-dot"></span>
          <span>SOFTWARE</span>
        </div>
      </section>

      <section id="services" className="products-section">
        <div className="products-heading">
          <p className="section-eyebrow">OUR PRODUCTS</p>

          <h2>Built for real-world use.</h2>

          <p>
            Practical tools designed for education, sports, and hands-on digital
            experiences.
          </p>
        </div>

        <div className="products-grid">
          <article className="product-card">
            <div className="product-copy">
              <span className="product-tag">EDUCATION</span>

              <h3>Rapid Response Assessment™</h3>

              <p>
                A digital assessment platform for K-12 and college educators to
                quickly evaluate their students' knowledge.
              </p>

              <a href="https://andrewscheiner.github.io/_includes/PROJECTS/RapidResponseAssessment/index.html" 
                target="_blank"
                rel="noopener noreferrer"
                className="product-link">
                Preview this product <span aria-hidden="true">↗</span>
              </a>
              <a href="https://forms.gle/VYqWkfJPm3x7EAYNA" 
                target="_blank"
                rel="noopener noreferrer"
                className="product-link">
                Request more information <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="product-visual product-visual-education">
              <div className="visual-card">
                <span className="visual-label">ASSESSMENT</span>
                <strong>Fast feedback.</strong>
                <p>Clearer insight into student understanding.</p>
              </div>
            </div>
          </article>

          <article className="product-card">
            <div className="product-copy">
              <span className="product-tag">EDUCATION</span>

              <h3>The Daily Debug™</h3>

              <p>
                Randomly generated "do-now" questions for educators to provide their students
                as a daily warm-up exercise when starting class.
              </p>

              <a href="/daily-debug" className="product-link">
                Visit The Daily Debug <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="product-visual product-visual-education">
              <div className="visual-card">
                <span className="visual-label">Daily Warmup</span>
                <strong>"What is one thing you want to learn today?"</strong>
                <p>Fun questions for daily engagement.</p>
              </div>
            </div>
          </article>

          <article className="product-card">
            <div className="product-copy">
              <span className="product-tag">SPORTS</span>

              <h3>Baseball Game Creator</h3>

              <p>
                A Microsoft Store-certified app that allows users to create a
                baseball game based on their own lineups and where they throw
                the ball.
              </p>

              <a
                href="https://apps.microsoft.com/detail/9n533p4jf5f9?hl=en-US&gl=US"
                target="_blank"
                rel="noopener noreferrer"
                className="product-link"
              >
                View on Microsoft Store <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="product-visual product-visual-sports">
              <div className="baseball-field">
                <div className="diamond"></div>
                <div className="base"></div>
                <div className="base base-two"></div>
                <div className="base base-three"></div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="products-heading">
          <p className="section-eyebrow">ABOUT SCHEINER DIGITAL SOLUTIONS</p>

          <h2>Practical solutions. Meaningful impact.</h2>

          <p>
            Scheiner Digital Solutions builds thoughtful digital products that
            help people <strong className="unique-strong">grow</strong>, <strong className="unique-strong">express creativity</strong>, and <strong className="unique-strong">solve problems</strong> in the real world.
          </p>
        </div>

        <div className="products-grid">
          <article
            className="product-card"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              width: "100%"
            }}
          >
            <div
              className="product-visual product-visual-education"
              style={{
                width: "100%",
                minHeight: "320px",
                order: 1
              }}
            >
              <img
                src="/Andrew_Scheiner.jpg"
                alt="Andrew Scheiner, CEO of Scheiner Digital Solutions"
                className="logo"
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                  objectPosition: "top"
                }}
              />
            </div>

            <div
              className="product-copy"
              style={{
                width: "100%",
                boxSizing: "border-box",
                order: 2
              }}
            >
              <span className="product-tag">FOUNDER & CEO</span>

              <h3>Andrew Scheiner</h3>
              <p>
                <strong class="unique-strong">B.S. in Computer Science & Data Analytics from Dickinson College</strong>
              </p>
              <br/>
              <p>
                <strong class="unique-strong">M.Ed. in Secondary Education from Kutztown University</strong> [In progress]
              </p>
              <br/>
              <p>
                <strong class="unique-strong">Currently teaching High School Computer Science</strong>
              </p>
              <br/>
              <div
                style={{
                  border: "2px solid #ffffff",
                  borderRadius: "8px",
                  padding: "16px",
                  margin: "16px 0",
                  color: "#ffffff"
                }}
              >
                <p style={{ margin: 0, color: "#ffffff" }}>
                  Andrew Scheiner has a unique background in teaching, computer science, data analytics,
                  and software development. Andrew uses Scheiner Digital Solutions as a platform to bring his innovative products
                  to life. His mission is to serve a wide community and invite aspiring developers to join in creating meaningful digital solutions that make a difference in the world.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/andrew-scheiner-8827b9233/"
                className="product-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Andrew's LinkedIn <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://andrewscheiner.github.io/"
                className="product-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Andrew's Personal Page <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://github.com/andrewscheiner"
                className="product-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Andrew's GitHub <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Scheiner Digital Solutions</p>
      </footer>
    </div>
  );
}