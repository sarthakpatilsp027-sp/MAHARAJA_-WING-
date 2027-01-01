import Navbar from "../../components/Navbar.jsx";
import "../../styles/Home.css";

const courses = [
  {
    number: "01",
    title: "PILOT TRAINING",
    description: "Build your aviation knowledge with structured pilot learning.",
    icon: "✈",
  },
  {
    number: "02",
    title: "AVIATION THEORY",
    description: "Understand the essential concepts of aviation and flight.",
    icon: "◈",
  },
  {
    number: "03",
    title: "ONLINE MOCK TESTS",
    description: "Prepare yourself through interactive aviation assessments.",
    icon: "◎",
  },
];

const learningFeatures = [
  ["01", "VIDEO LECTURES", "Learn through structured video lessons."],
  ["02", "STUDY MATERIALS", "Access digital notes, PDFs and e-books."],
  ["03", "ONLINE TESTS", "Practice with aviation-focused MCQs."],
  ["04", "PERFORMANCE", "Review your progress and test history."],
];

export default function Home() {
  return (
    <main className="mw-home">
      <Navbar />

      <section className="mw-hero" id="home">
        <div className="mw-hero-overlay" />
        <div className="mw-hero-content">
          <p className="mw-eyebrow"><span /> THE FUTURE OF AVIATION LEARNING</p>
          <h1>FLY BEYOND<br /><span>YOUR DREAMS.</span></h1>
          <p className="mw-hero-description">
            Discover your potential. Explore aviation. Build your journey
            towards the skies with MAHARAJA WINGS.
          </p>
          <div className="mw-hero-actions">
            <a href="#courses" className="mw-gold-button">EXPLORE COURSES <span>↗</span></a>
            <a href="#about" className="mw-outline-button">DISCOVER MORE</a>
          </div>
          <div className="mw-hero-caption">
            <span>01</span><span className="mw-caption-line" />
            <span>YOUR AVIATION JOURNEY STARTS HERE</span>
          </div>
        </div>
        <div className="mw-hero-side-text">MAHARAJA WINGS — DREAM. LEARN. FLY.</div>
        <div className="mw-scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="mw-about mw-section" id="about">
        <div className="mw-about-image">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=90"
            alt="Passenger aircraft flying above clouds"
            loading="lazy"
          />
          <div className="mw-image-label">EXPLORE THE WORLD OF AVIATION</div>
        </div>
        <div className="mw-about-content">
          <p className="mw-section-label">ABOUT OUR ACADEMY</p>
          <h2>WHERE PASSION<br />MEETS <span>AVIATION.</span></h2>
          <p>
            MAHARAJA WINGS is an aviation learning platform designed to help
            students explore aviation knowledge through structured courses,
            digital resources and interactive assessments.
          </p>
          <a href="#learning" className="mw-text-link">DISCOVER OUR PLATFORM ↗</a>
        </div>
      </section>

      <section className="mw-courses mw-section" id="courses">
        <div className="mw-section-heading">
          <div>
            <p className="mw-section-label">YOUR LEARNING JOURNEY</p>
            <h2>EXPLORE OUR <span>COURSES.</span></h2>
          </div>
          <p>Build your knowledge. Strengthen your skills. Move closer to your aviation goals.</p>
        </div>
        <div className="mw-course-grid">
          {courses.map((course) => (
            <article className="mw-course-card" key={course.number}>
              <div className="mw-course-top">
                <span>{course.number}</span><span className="mw-course-icon">{course.icon}</span>
              </div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <a href="#learning">EXPLORE COURSE ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="mw-learning mw-section" id="learning">
        <p className="mw-section-label">A SMARTER WAY TO LEARN</p>
        <h2>YOUR KNOWLEDGE.<br /><span>YOUR FLIGHT PATH.</span></h2>
        <div className="mw-learning-grid">
          {learningFeatures.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mw-cta" id="contact">
        <p className="mw-section-label">THE SKY IS NOT THE LIMIT</p>
        <h2>YOUR JOURNEY<br />BEGINS <span>HERE.</span></h2>
        <p>Take the first step towards your aviation learning goals.</p>
        <a href="#courses" className="mw-gold-button">START EXPLORING ↗</a>
      </section>

      <footer className="mw-footer">
        <div className="mw-footer-brand">
          <span className="mw-logo-mark">MW</span>
          <div><strong>MAHARAJA WINGS</strong><small>AVIATION ACADEMY</small></div>
        </div>
        <p>Learn. Explore. Achieve.</p>
        <p>© 2026 MAHARAJA WINGS. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}
