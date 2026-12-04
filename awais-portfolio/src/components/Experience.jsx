
import React from 'react';
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  CheckCircle2
} from 'lucide-react';

const education = [
  {
    date: '2023 – 2027',
    title: 'BS Computer Engineering',
    place: 'Bahauddin Zakariya University (BZU), Multan, Pakistan',
    icon: GraduationCap,
    details: [
      'Studying core computer engineering concepts, programming, data structures, digital systems and computer architecture.',
      'Developing practical knowledge of Artificial Intelligence, Machine Learning and Computer Vision.',
      'Working on academic projects involving intelligent systems, software development and emerging technologies.'
    ]
  },
  {
    date: '2021 – 2023',
    title: 'FSc Pre-Engineering',
    place: 'Oxford Public College',
    icon: GraduationCap,
    details: [
      'Completed intermediate education with a focus on Mathematics, Physics and Chemistry.',
      'Developed a strong foundation in analytical thinking, mathematics and technical problem-solving.'
    ]
  }
];

const experience = [
  {
    date: 'August – October 2026',
    title: 'Machine Learning Intern',
    roleType: 'SafeX Solutions',
    icon: Briefcase,
    details: [
      'Completed a six-week Skills Development Internship Program in Machine Learning.',
      'Worked on data preprocessing, machine learning model development, training and evaluation using Python.',
      'Developed a Face Recognition Attendance System using OpenCV and computer vision techniques.',
      'Applied NumPy, Pandas, Matplotlib and Scikit-learn in practical machine learning workflows.'
    ]
  },
  {
    date: '2025 – Present',
    title: 'AI & Machine Learning Developer',
    roleType: 'Projects & Practical Learning',
    icon: Briefcase,
    details: [
      'Developing machine learning and computer vision applications using Python, Scikit-learn, TensorFlow and OpenCV.',
      'Working on AutoGuard AI, a predictive maintenance system for vehicle and industrial machinery.',
      'Developing SafePath AI, an AI-powered visual navigation and environmental assistance system for visually impaired users.',
      'Exploring deep learning, generative AI, object detection and intelligent automation.'
    ]
  },
  {
    date: '2024 – Present',
    title: 'Full-Stack Web Developer',
    roleType: 'Independent Development',
    icon: Briefcase,
    details: [
      'Building responsive and interactive web applications using HTML, CSS, JavaScript and React.',
      'Developing backend services and REST APIs using Python, FastAPI and Flask.',
      'Integrating machine learning models with web applications to create practical AI-powered solutions.',
      'Working with Git, GitHub, Supabase and modern development tools.'
    ]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-shell reveal-on-scroll"
    >
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">
            My Professional Journey
          </span>

          <h2>Experience &amp; Education</h2>

          <p className="section-desc">
            My academic background, internship experience
            and practical development journey in Artificial
            Intelligence, Machine Learning and Software Engineering.
          </p>
        </div>

        <div className="experience-columns">

          {/* Professional Experience Column */}
          <div className="experience-column">

            <div className="column-heading">
              <Briefcase size={20} className="col-icon" />
              <h3>Experience &amp; Projects</h3>
            </div>

            <div className="timeline">
              {experience.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="timeline-item"
                  >
                    <div className="timeline-marker">
                      <div className="timeline-icon">
                        <Icon size={16} />
                      </div>

                      <div className="timeline-line"></div>
                    </div>

                    <div className="timeline-content glass-panel">

                      <div className="timeline-badge-row">
                        <span className="timeline-date">
                          <Calendar size={13} />
                          {item.date}
                        </span>

                        <span className="timeline-role-badge">
                          {item.roleType}
                        </span>
                      </div>

                      <h4>{item.title}</h4>

                      <ul className="timeline-bullets">
                        {item.details.map((point, idx) => (
                          <li key={idx}>
                            <CheckCircle2
                              size={14}
                              className="timeline-bullet-icon"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education Column */}
          <div className="experience-column">

            <div className="column-heading">
              <GraduationCap
                size={20}
                className="col-icon"
              />
              <h3>Academic Education</h3>
            </div>

            <div className="timeline">
              {education.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="timeline-item"
                  >
                    <div className="timeline-marker">
                      <div className="timeline-icon">
                        <Icon size={16} />
                      </div>

                      <div className="timeline-line"></div>
                    </div>

                    <div className="timeline-content glass-panel">

                      <div className="timeline-badge-row">
                        <span className="timeline-date">
                          <Calendar size={13} />
                          {item.date}
                        </span>
                      </div>

                      <h4>{item.title}</h4>

                      <p className="timeline-place">
                        <MapPin size={14} />
                        {item.place}
                      </p>

                      <ul className="timeline-bullets">
                        {item.details.map((point, idx) => (
                          <li key={idx}>
                            <CheckCircle2
                              size={14}
                              className="timeline-bullet-icon"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
