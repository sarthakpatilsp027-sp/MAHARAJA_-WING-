
import { useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import "../../styles/Courses.css";

const courses = [
  {
    id: 1,
    title: "Pilot Training Basics",
    category: "PILOT TRAINING",
    subtitle: "Start Your Journey Towards The Skies",
    level: "Beginner",
    duration: "3 Months",
    access: "free",
    image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    title: "Air Navigation",
    category: "AVIATION THEORY",
    subtitle: "Master The Science Of Navigation",
    level: "Intermediate",
    duration: "Coming Soon",
    access: "paid",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    title: "Aircraft Systems",
    category: "AIRCRAFT KNOWLEDGE",
    subtitle: "Explore The Technology Behind Flight",
    level: "Beginner",
    duration: "2 Months",
    access: "free",
    image: "/images/aircraft-systems.png",
  },
];

export default function Courses() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = courses.filter(
    (course) => filter === "all" || course.access === filter
  );

  return (
    <>
      <Navbar />

      <main className="mw-catalog-page">

        <section className="mw-catalog-hero">
          <div className="mw-catalog-hero-content">
            <span className="mw-catalog-label">
              MAHARAJA WINGS / COURSE DIRECTORY
            </span>

            <h1>
              CHOOSE YOUR
              <br />
              <span>FLIGHT PATH.</span>
            </h1>

            <p>
              Explore aviation learning programmes.
              Build your knowledge, develop your skills
              and take your next step towards the aviation world.
            </p>

            <a href="#course-library" className="mw-catalog-primary">
              EXPLORE ALL COURSES <span>↗</span>
            </a>
          </div>

          <div className="mw-catalog-hero-image">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85"
              alt="Aircraft flying above the clouds"
            />
            <span>01 / YOUR AVIATION JOURNEY</span>
          </div>
        </section>

        <section className="mw-catalog-intro" id="course-library">
          <div>
            <span className="mw-catalog-label">
              FIND YOUR SPECIALISATION
            </span>
            <h2>EXPLORE OUR <span>COURSES</span></h2>
          </div>

          <p>
            Choose a learning programme that matches your goals.
            Learn with structured aviation content and practice.
          </p>
        </section>

        <section className="mw-catalog-content">
          <div className="mw-catalog-toolbar">
            <span>
              AVAILABLE PROGRAMMES / {filtered.length} COURSES
            </span>

            <div className="mw-catalog-filters">
              {[
                ["all", "All Courses"],
                ["free", "Free Courses"],
                ["paid", "Paid Courses"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={filter === value ? "active" : ""}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mw-catalog-grid">
            {filtered.map((course, index) => (
              <article className="mw-catalog-card" key={course.id}>
                <div className="mw-catalog-card-image">
                  <img
                    src={course.image}
                    alt={course.title}
                    onError={(event) => {
                      if (!event.currentTarget.dataset.fallback) {
                        event.currentTarget.dataset.fallback = "true";
                        event.currentTarget.src =
                          "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85";
                      }
                    }}
                  />

                  <span className="mw-card-number">
                    0{index + 1}
                  </span>

                  <span className={`mw-access-badge ${course.access}`}>
                    {course.access === "free" ? "FREE" : "PAID"}
                  </span>
                </div>

                <div className="mw-catalog-card-body">
                  <span className="mw-card-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>
                  <p>{course.subtitle}</p>

                  <div className="mw-card-meta">
                    <div>
                      <small>LEVEL</small>
                      <strong>{course.level}</strong>
                    </div>

                    <div>
                      <small>DURATION</small>
                      <strong>{course.duration}</strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mw-view-course"
                    onClick={() => setSelected(course)}
                  >
                    VIEW COURSE DETAILS <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {selected && (
          <div
            className="mw-course-modal"
            onClick={() => setSelected(null)}
          >
            <div
              className="mw-course-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="mw-modal-close"
                onClick={() => setSelected(null)}
              >
                ×
              </button>

              <span className="mw-catalog-label">
                COURSE INFORMATION
              </span>

              <h2>{selected.title}</h2>
              <p>{selected.subtitle}</p>

              <div className="mw-modal-meta">
                <span>Level: {selected.level}</span>
                <span>Duration: {selected.duration}</span>
              </div>

              <strong>
                {selected.access === "free"
                  ? "FREE COURSE"
                  : "PAID COURSE • COMING SOON"}
              </strong>
            </div>
          </div>
        )}

        <section className="mw-catalog-cta">
          <span className="mw-catalog-label">
            YOUR FUTURE STARTS HERE
          </span>

          <h2>READY TO <span>TAKE OFF?</span></h2>

          <p>
            Begin your aviation learning journey with MAHARAJA WINGS.
          </p>

          <a href="#course-library">EXPLORE PROGRAMMES ↗</a>
        </section>

      </main>

      <footer className="mw-catalog-footer">
        <h2>MAHARAJA <span>WINGS</span></h2>
        <p>AVIATION ACADEMY</p>
        <small>© 2027 MAHARAJA WINGS. ALL RIGHTS RESERVED.</small>
      </footer>
    </>
  );
}
