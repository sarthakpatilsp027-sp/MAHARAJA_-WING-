
import { useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import "../../styles/Learning.css";

const lessons = [
  { id: 1, title: "Introduction to Aviation", duration: "08:45" },
  { id: 2, title: "Principles of Flight", duration: "12:30" },
  { id: 3, title: "Aircraft Structure", duration: "10:20" },
  { id: 4, title: "Flight Instruments", duration: "15:10" },
];

export default function Learning() {
  const [activeLesson, setActiveLesson] = useState(1);
  const [completed, setCompleted] = useState([]);
  const [showMessage, setShowMessage] = useState(false);

  const currentLesson = lessons.find(
    (lesson) => lesson.id === activeLesson
  );

  const progress = Math.round(
    (completed.length / lessons.length) * 100
  );

  const markComplete = () => {
    setCompleted((previous) =>
      previous.includes(activeLesson)
        ? previous
        : [...previous, activeLesson]
    );
  };

  const selectLesson = (id) => {
    setActiveLesson(id);
    setShowMessage(false);
  };

  return (
    <>
      <Navbar />

      <main className="mw-learning-page">

        {/* STUDENT HEADER */}

        <header className="mw-learning-top">
          <div>
            <span className="mw-learning-breadcrumb">
              STUDENT PORTAL / MY COURSES / PILOT TRAINING
            </span>

            <h1>Course Learning</h1>
          </div>

          <div className="mw-learning-live">
            <span></span>
            COURSE IN PROGRESS
          </div>
        </header>

        {/* COURSE INFORMATION */}

        <section className="mw-learning-course">
          <div>
            <span className="mw-learning-label">
              CURRENTLY ENROLLED COURSE
            </span>

            <h2>Pilot Training Basics</h2>

            <p>
              Learn aviation fundamentals, flight principles
              and essential aircraft knowledge.
            </p>
          </div>

          <div className="mw-course-code">
            <strong>01</strong>
            <small>AVIATION COURSE</small>
          </div>
        </section>

        {/* MAIN WORKSPACE */}

        <section className="mw-learning-workspace">

          {/* VIDEO SECTION */}

          <div className="mw-learning-main">

            <div className="mw-learning-title">
              <h3>Course Video</h3>
              <span>
                LESSON {String(activeLesson).padStart(2, "0")}
              </span>
            </div>

            <div className="mw-learning-video">

              <img
                src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1400&q=85"
                alt="Aircraft pilot training lesson"
              />

              <div className="mw-learning-video-overlay"></div>

              <div className="mw-learning-video-content">

                <span>NOW LEARNING</span>

                <h2>{currentLesson.title}</h2>

                <button
                  type="button"
                  aria-label="Show video preview information"
                  onClick={() => setShowMessage(!showMessage)}
                >
                  ▶
                </button>

                <small>VIDEO LESSON PREVIEW</small>

              </div>

              <div className="mw-video-footer">
                <span>MAHARAJA WINGS</span>
                <span>{currentLesson.duration}</span>
              </div>

            </div>

            {showMessage && (
              <div className="mw-video-notice">
                Video preview is ready. The actual instructor
                video will be connected when the lesson video
                is added.
              </div>
            )}

            {/* LESSON DESCRIPTION */}

            <div className="mw-current-lesson">

              <span className="mw-learning-label">
                CURRENT LESSON
              </span>

              <h2>{currentLesson.title}</h2>

              <p>
                Understand the lesson concepts step by step.
                Complete this lesson before moving forward
                in your aviation learning journey.
              </p>

            </div>

            {/* LESSON CONTROLS */}

            <div className="mw-learning-controls">

              <button
                type="button"
                className="mw-learning-outline-btn"
                disabled={activeLesson === 1}
                onClick={() => selectLesson(activeLesson - 1)}
              >
                ← PREVIOUS
              </button>

              <button
                type="button"
                className="mw-learning-gold-btn"
                disabled={completed.includes(activeLesson)}
                onClick={markComplete}
              >
                {completed.includes(activeLesson)
                  ? "COMPLETED ✓"
                  : "MARK LESSON COMPLETE"}
              </button>

              <button
                type="button"
                className="mw-learning-outline-btn"
                disabled={activeLesson === lessons.length}
                onClick={() => selectLesson(activeLesson + 1)}
              >
                NEXT LESSON →
              </button>

            </div>

          </div>

          {/* MODULE SIDEBAR */}

          <aside className="mw-learning-sidebar">

            <div className="mw-sidebar-title">
              <div>
                <span className="mw-learning-label">
                  COURSE CONTENT
                </span>

                <h2>Modules</h2>
              </div>

              <span className="mw-module-count">
                {lessons.length}
              </span>
            </div>

            <p className="mw-sidebar-description">
              Select a lesson to continue learning.
            </p>

            <div className="mw-module-list">

              {lessons.map((lesson) => (
                <button
                  type="button"
                  key={lesson.id}
                  className={`mw-module-item ${
                    activeLesson === lesson.id ? "active" : ""
                  }`}
                  onClick={() => selectLesson(lesson.id)}
                >

                  <span className="mw-module-icon">
                    {completed.includes(lesson.id)
                      ? "✓"
                      : String(lesson.id).padStart(2, "0")}
                  </span>

                  <span className="mw-module-info">

                    <strong>MODULE {lesson.id}</strong>

                    <small>{lesson.title}</small>

                    <small>{lesson.duration}</small>

                  </span>

                  <span className="mw-module-arrow">›</span>

                </button>
              ))}

            </div>

            {/* SIDEBAR PROGRESS */}

            <div className="mw-sidebar-progress">

              <span>YOUR PROGRESS</span>

              <h3>{progress}%</h3>

              <div className="mw-progress-track">
                <div style={{ width: `${progress}%` }}></div>
              </div>

              <small>
                {completed.length} of {lessons.length} lessons completed
              </small>

            </div>

          </aside>

        </section>

        {/* OVERALL PROGRESS */}

        <section className="mw-overall-progress">

          <div>
            <span className="mw-learning-label">
              LEARNING PERFORMANCE
            </span>

            <h2>Course Progress</h2>
          </div>

          <strong>{progress}%</strong>

          <div className="mw-overall-track">
            <div style={{ width: `${progress}%` }}></div>
          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="mw-learning-footer">
        <h2>MAHARAJA <span>WINGS</span></h2>
        <p>AVIATION ACADEMY</p>
        <small>© 2027 MAHARAJA WINGS. ALL RIGHTS RESERVED.</small>
      </footer>
    </>
  );
}
