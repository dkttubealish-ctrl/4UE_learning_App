
import React from 'react';

const divisions = [
  {
    number: '01',
    title: 'University Education',
    description: 'University courses, lecture notes, textbooks, videos and examinations.',
    icon: '🎓'
  },
  {
    number: '02',
    title: 'High School Education',
    description: 'School subjects, revision materials, exercises and examinations.',
    icon: '📚'
  },
  {
    number: '03',
    title: 'College Education',
    description: 'TVET, technical education and practical vocational training.',
    icon: '🏫'
  },
  {
    number: '04',
    title: 'Professional Skills',
    description: 'Programming, business, technology, design and entrepreneurship.',
    icon: '💻'
  },
  {
    number: '05',
    title: 'Languages',
    description: 'English and other languages, grammar, vocabulary and communication.',
    icon: '🌍'
  },
  {
    number: '06',
    title: 'Educational Resources',
    description: 'Digital library, PDFs, textbooks, short notes and learning videos.',
    icon: '📖'
  }
];

function App() {
  return (
    <div className="app">

      <header className="navbar">
        <a href="#" className="logo">4U<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#divisions">Divisions</a>
          <a href="#about">About</a>
          <a href="#membership">Membership</a>
        </nav>

        <div className="nav-actions">
          <a href="login.html" className="login-btn">Sign In</a>
          <a href="register.html" className="register-btn">
            Get Started
          </a>
        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div className="hero-content">

            <span className="eyebrow">
              LEARN • CREATE • GROW
            </span>

            <h1>
              Your Future Begins
              <span> With 4U Learning.</span>
            </h1>

            <p>
              One educational platform for university students,
              high school students, college learners and future
              professionals. Learn knowledge, develop skills
              and build your future.
            </p>

            <div className="hero-actions">
              <a href="register.html" className="primary-btn">
                Join 4U Learning
              </a>

              <a href="#divisions" className="secondary-btn">
                Explore Divisions
              </a>
            </div>

            <div className="hero-note">
              One membership. Six learning divisions.
              One year of access.
            </div>

          </div>

          <div className="hero-visual">
            <div className="learning-card">
              <div className="learning-icon">🎓</div>
              <h3>4U Learning</h3>
              <p>Intelligence for You</p>
              <div className="learning-stat">
                <span>6</span>
                <small>Learning Divisions</small>
              </div>
            </div>
          </div>
        </section>

        <section className="divisions-section" id="divisions">

          <div className="section-heading">
            <span className="eyebrow">WHAT YOU CAN LEARN</span>
            <h2>Explore Our Learning Divisions</h2>
            <p>
              Discover educational opportunities and resources
              across six major learning areas.
            </p>
          </div>

          <div className="division-grid">
            {divisions.map((division) => (
              <article className="division-card" key={division.number}>

                <div className="division-icon">
                  {division.icon}
                </div>

                <span className="division-number">
                  {division.number}
                </span>

                <h3>{division.title}</h3>

                <p>{division.description}</p>

                <a href="register.html">
                  Start Learning →
                </a>

              </article>
            ))}
          </div>

        </section>

        <section className="about-section" id="about">

          <span className="eyebrow">ABOUT 4U</span>

          <h2>Education Beyond Boundaries</h2>

          <p>
            4U Learning aims to make quality education,
            practical skills and educational resources
            accessible through one integrated digital platform.
            Our mission is to support lifelong learning and
            personal development.
          </p>

        </section>

        <section className="membership-section" id="membership">

          <span className="eyebrow">4U MEMBERSHIP</span>

          <h2>One Membership. All Divisions.</h2>

          <p>
            Register, activate your annual membership and
            access all six learning divisions.
          </p>

          <div className="membership-card">
            <h3>4U All-Access Membership</h3>
            <h2>1 Year</h2>

            <ul>
              <li>✓ University Education</li>
              <li>✓ High School Education</li>
              <li>✓ College Education</li>
              <li>✓ Professional Skills</li>
              <li>✓ Languages</li>
              <li>✓ Educational Resources</li>
            </ul>

            <a href="register.html" className="primary-btn">
              Become a Member
            </a>
          </div>

        </section>

      </main>

      <footer className="footer">
        <h2>4U Learning</h2>
        <p>Intelligence for You.</p>
        <p>© {new Date().getFullYear()} 4U Learning. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
