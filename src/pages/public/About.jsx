
import Navbar from "../../components/Navbar.jsx";
import "../../styles/About.css";

const features = [
  {
    number: "01",
    title: "VIDEO LECTURES",
    description: "Learn aviation concepts through structured video lessons.",
    icon: "▶",
  },
  {
    number: "02",
    title: "STUDY MATERIALS",
    description: "Explore digital notes, PDFs and aviation e-books.",
    icon: "▤",
  },
  {
    number: "03",
    title: "ONLINE TESTS",
    description: "Improve your knowledge with interactive MCQ tests.",
    icon: "◎",
  },
  {
    number: "04",
    title: "PROGRESS TRACKING",
    description: "Understand your learning progress and performance.",
    icon: "↗",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <Navbar />

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <p className="about-eyebrow">DISCOVER MAHARAJA WINGS</p>
          <h1>ABOUT <span>OUR ACADEMY.</span></h1>
          <p>
            Inspiring the next generation of aviation learners
            through knowledge, technology and ambition.
          </p>
          <a href="#overview" className="about-gold-btn">
            DISCOVER OUR STORY ↗
          </a>
        </div>
        <span className="about-vertical-text">
          MAHARAJA WINGS • AVIATION ACADEMY
        </span>
      </section>

      {/* ACADEMY OVERVIEW */}
      <section className="about-overview" id="overview">
        <div className="about-overview-image">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=90"
            alt="Aircraft flying above clouds"
          />
          <div className="about-image-caption">
            EXPLORE THE WORLD OF AVIATION
          </div>
        </div>

        <div className="about-overview-content">
          <p className="about-label">WHO WE ARE</p>
          <h2>
            BUILDING THE<br />
            FUTURE OF <span>AVIATION.</span>
          </h2>
          <p>
            MAHARAJA WINGS is an aviation education and learning
            platform created for students who aspire to explore
            the world of aviation.
          </p>
          <p>
            Our platform brings together structured video
            lectures, digital study materials, online tests
            and learning resources to support students
            throughout their educational journey.
          </p>
          <a href="#vision" className="about-text-link">
            EXPLORE OUR VISION ↗
          </a>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="about-vision" id="vision">
        <div className="about-section-heading">
          <p className="about-label">OUR PURPOSE</p>
          <h2>VISION & <span>MISSION.</span></h2>
          <p>
            Driven by knowledge. Inspired by aviation.
            Focused on helping students move forward.
          </p>
        </div>

        <div className="about-purpose-grid">
          <article className="about-purpose-card">
            <span className="about-card-number">01 / OUR VISION</span>
            <div className="about-purpose-icon">✈</div>
            <h3>INSPIRE THE FUTURE.</h3>
            <p>
              To create an accessible and engaging aviation
              learning environment that inspires students
              to pursue their ambitions.
            </p>
          </article>

          <article className="about-purpose-card">
            <span className="about-card-number">02 / OUR MISSION</span>
            <div className="about-purpose-icon">◈</div>
            <h3>EMPOWER THROUGH KNOWLEDGE.</h3>
            <p>
              To provide structured educational resources,
              digital learning tools and practice opportunities
              that support aviation students.
            </p>
          </article>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why">
        <div className="about-why-image">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1400&q=90"
            alt="Commercial aircraft in the sky"
            loading="lazy"
          />
        </div>

        <div className="about-why-content">
          <p className="about-label">THE MAHARAJA WINGS DIFFERENCE</p>
          <h2>WHY CHOOSE <span>US?</span></h2>
          <p>
            A focused learning environment designed to make
            aviation education more organised and accessible.
          </p>

          <ul>
            <li><span>01</span> Structured Learning Resources</li>
            <li><span>02</span> Flexible Digital Learning</li>
            <li><span>03</span> Interactive Practice Tests</li>
            <li><span>04</span> Learning Progress Overview</li>
          </ul>
        </div>
      </section>

      {/* OUR FEATURES */}
      <section className="about-features" id="features">
        <div className="about-section-heading">
          <p className="about-label">LEARN WITHOUT LIMITS</p>
          <h2>OUR LEARNING <span>FEATURES.</span></h2>
          <p>
            Everything students need to explore and strengthen
            their aviation knowledge in one learning platform.
          </p>
        </div>

        <div className="about-features-grid">
          {features.map((feature) => (
            <article className="about-feature-card" key={feature.number}>
              <div className="about-feature-top">
                <span>{feature.number}</span>
                <span className="about-feature-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="/#courses">EXPLORE LEARNING ↗</a>
            </article>
          ))}
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="about-journey">
        <p className="about-label">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2>
          FROM LEARNING<br />
          TO <span>NEW HEIGHTS.</span>
        </h2>
        <p>
          Discover aviation concepts, develop your knowledge,
          practise your skills and keep progressing.
        </p>

        <div className="about-journey-steps">
          <div><span>01</span><strong>DISCOVER</strong><small>Explore aviation</small></div>
          <div><span>02</span><strong>LEARN</strong><small>Build knowledge</small></div>
          <div><span>03</span><strong>PRACTISE</strong><small>Test your skills</small></div>
          <div><span>04</span><strong>PROGRESS</strong><small>Move forward</small></div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-final-cta">
        <p className="about-label">THE SKY IS NOT THE LIMIT</p>
        <h2>YOUR JOURNEY<br />BEGINS <span>HERE.</span></h2>
        <p>Explore the world of aviation learning with MAHARAJA WINGS.</p>
        <a href="/#courses" className="about-gold-btn">
          EXPLORE COURSES ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <div className="about-footer-brand">
          <span className="about-footer-mark">MW</span>
          <div>
            <strong>MAHARAJA WINGS</strong>
            <small>AVIATION ACADEMY</small>
          </div>
        </div>
        <p>LEARN. EXPLORE. ACHIEVE.</p>
        <p>© 2026 MAHARAJA WINGS. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}
