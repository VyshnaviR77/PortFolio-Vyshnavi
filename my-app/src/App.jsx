import { useState } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modalstatus, setmodalstatus] = useState(false);

  return (
    <>
      <div className="text-light min-vh-100">
        {/* Navigation */}
        <nav className="navbar navbar-expand-md fixed-top glass border-bottom border-secondary py-3">
          <div className="container">
            <a className="navbar-brand fw-bold fs-3" href="#">
              <span className="brand-gradient">Vyshnavi</span><span className="text-white"> R</span>
            </a>

            <button
              className="navbar-toggler border-0 text-teal"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="fs-2">{isMenuOpen ? '✕' : '☰'}</span>
            </button>

            <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
              <ul className="navbar-nav ms-auto align-items-center gap-4 pt-3 pt-md-0">
                <li className="nav-item"><a className="nav-link text-light hover-teal" href="#home">Home</a></li>
                                <li className="nav-item"><a className="nav-link text-light hover-teal" href="#project">Projects</a></li>

                <li className="nav-item"><a className="nav-link text-light hover-teal" href="#about">About</a></li>
                <li className="nav-item"><a className="nav-link text-light hover-teal" href="#skills">Skills</a></li>

                <li className="nav-item">
                  <a href="mailto:vyshnavir7707@gmail.com" className="btn btn-teal-solid fw-bold px-4 py-2">Contact Me</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
       <section id="home" className="container pt-5 mt-5">
  <div className="row align-items-center min-vh-100 py-5">

    {/* LEFT CONTENT */}
    <div className="col-md-6">
      <p className="code-font text-teal mb-3 tracking-widest text-uppercase fw-bold small">
        Full Stack Developer | MERN Stack
      </p>

      <h1 className="display-2 fw-bolder mb-3 text-white">
        Hi, I'm <span className="text-teal">Vyshnavi</span>
      </h1>

      <h2 className="fs-3 fw-semibold text-secondary mb-4">
        Building modern, scalable & user-friendly web applications
      </h2>

      <p className="text-secondary mb-5" style={{ maxWidth: "500px" }}>
        I create responsive full-stack applications using React, Node.js, and MongoDB.
        Passionate about solving real-world problems with clean and efficient code.
      </p>

      <div className="d-flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-teal-solid btn-lg px-5 py-3 fw-bold shadow-teal">
          View Projects
        </a>

        <a href="Vyshnavi_mern stack.pdf" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold">
          Download Resume
        </a>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="col-md-6 text-center mt-5 mt-md-0">
      <div className="profile-wrapper">
        <img
          src="vyshnavi.jpg"   // 👉 put your image in public folder
          alt="Vyshnavi"
          className="img-fluid profile-img"
        />
      </div>
    </div>

  </div>
</section>

        {/* Skills Section */}
        <section id="skills" className="py-5 bg-black-depth overflow-hidden">
          <div className="container mb-5 text-center">
            <h2 className="display-5 fw-bold text-white mt-2">Technical Proficiency</h2>
          </div>

          <div className="marquee-wrapper py-4">
            <div className="animate-marquee d-flex gap-5">
              {[1, 2].map((i) => (
                <div key={i} className="d-flex gap-5">
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-html5 text-danger display-5"></i>
                    <div><h5 className="mb-0 text-white">HTML5</h5><small className="text-secondary">Structure</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-css3-alt text-primary display-5"></i>
                    <div><h5 className="mb-0 text-white">CSS3</h5><small className="text-secondary">Design</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-js text-warning display-5"></i>
                    <div><h5 className="mb-0 text-white">JavaScript</h5><small className="text-secondary">Logic</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-react text-info display-5"></i>
                    <div><h5 className="mb-0 text-white">React.js</h5><small className="text-secondary">Frontend</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-solid fa-leaf text-success display-5"></i>
                    <div><h5 className="mb-0 text-white">MongoDB</h5><small className="text-secondary">Database</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-node-js text-success display-5"></i>
                    <div><h5 className="mb-0 text-white">Node.js</h5><small className="text-secondary">Runtime</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-solid fa-server text-secondary display-5"></i>
                    <div><h5 className="mb-0 text-white">Express.js</h5><small className="text-secondary">Backend</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-bootstrap text-purple display-5"></i>
                    <div><h5 className="mb-0 text-white">Bootstrap</h5><small className="text-secondary">UI Kit</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-brands fa-git-alt text-orange display-5"></i>
                    <div><h5 className="mb-0 text-white">Git</h5><small className="text-secondary">Version</small></div>
                  </div>
                  <div className="skill-item d-flex align-items-center gap-3 px-3">
                    <i className="fa-solid fa-wind text-info display-5"></i>
                    <div><h5 className="mb-0 text-white">Tailwind</h5><small className="text-secondary">Styling</small></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-5 bg-black-depth position-relative overflow-hidden">
          <div className="position-absolute bottom-0 end-0 bg-teal-blur rounded-circle blur-xl pointer-events-none"
            style={{ width: '250px', height: '250px', opacity: '0.1' }}></div>

          <div className="container py-5">
            <div className="row align-items-center gx-lg-5">
              <div className="col-lg-6 mb-5 mb-lg-0">
                <div className="d-inline-block px-3 py-1 rounded-pill border border-teal-50 border-opacity-25 bg-teal-subtle text-teal fw-bold text-uppercase small tracking-widest mb-4">
                  About Me
                </div>
                <h2 className="display-4 fw-bold text-white mb-4">
                  I'm <span className="text-teal">Vyshnavi</span> R <br />
                  a MERN Stack Developer
                </h2>
                <p className="lead text-secondary mb-4">
  I am a passionate and detail-oriented Full Stack MERN Developer with a strong foundation in building scalable and user-friendly web applications. 
  I enjoy turning ideas into real-world solutions using technologies like React, Node.js, Express, and MongoDB. 
  I recently completed my <strong>B.Tech in Computer Science and Engineering (CSE)</strong> and am actively seeking opportunities to grow, contribute, and create impactful digital experiences.
</p>
                <div className="pt-2">
                  <a href="#contact" className="text-teal fw-bold text-decoration-none border-bottom border-teal border-2 pb-1 hover-white transition">
                    Let's work together &rarr;
                  </a>
                </div>
              </div>

              <div className="col-lg-6 position-relative">
                <div className="position-absolute inset-n2 bg-gradient-teal-lime rounded-4 blur-sm opacity-25"></div>
                <div className="position-relative glass border border-secondary p-4 p-md-5 rounded-4 shadow-lg">
                  <h3 className="h4 fw-bold text-white mb-5 d-flex align-items-center gap-3">
                    <i className="fa-solid fa-briefcase text-teal"></i>
                    Experience
                  </h3>

                  <div className="position-relative ps-4 border-start border-secondary border-2 ms-2">
                    <div className="position-absolute bg-teal rounded-circle shadow-teal"
                      style={{ width: '14px', height: '14px', left: '-8px', top: '5px' }}></div>
                    <div className="mb-2">
                      <span className="badge bg-teal-subtle text-teal text-uppercase py-2 px-3 rounded">
                        2025
                      </span>
                    </div>
                    <h4 className="h5 fw-bold text-white mb-1">MERN Stack Developer</h4>
                    <p className="text-lime fw-medium mb-3">Luminar Technolab</p>
                    <p className="text-secondary small lh-base">
                      Working on end-to-end web solutions, integrating MongoDB, Express, React, and Node.js.
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      onClick={() => setmodalstatus(true)}
                      className="p-3 w-100 text-start bg-secondary bg-opacity-10 rounded-3 border border-secondary border-opacity-25 education-card-btn transition-all"
                      style={{ cursor: 'pointer', outline: 'none', background: 'none' }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-secondary bg-opacity-25 p-3 rounded-3">
                          <i className="fa-solid fa-graduation-cap text-teal fs-4"></i>
                        </div>
                        <div>
                          <h3 className="text-white fw-bold mb-0 small">Education Details</h3>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* projects */}
        {/* Projects Section */}
<section id="projects" className="py-5 bg-black-depth position-relative">
  <div className="container py-5">
    {/* Section Header */}
    <div className="text-center mb-5">
      <div className="d-inline-block px-3 py-1 rounded-pill border border-teal-50 border-opacity-25 bg-teal-subtle text-teal fw-bold text-uppercase small tracking-widest mb-3">
        My Works
      </div>
      <h2 className="display-5 fw-bold text-white">Featured <span className="text-teal">Projects</span></h2>
     
    </div>

    <div className="row g-4">
      {/* Project Card 1 */}
      <div className="col-lg-6">
        <div className="project-card h-100 glass border border-secondary p-4 p-md-5 rounded-4 position-relative overflow-hidden">
          {/* Ribbon Badge */}
          <div className="project-badge">Full Stack</div>
          
          <div className="mb-4">
            <i className="fa-solid fa-rocket text-teal display-5"></i>
          </div>
          
          <h3 className="h3 fw-bold text-white mb-3">Learning Managment System</h3>
          <p className="text-secondary lead small mb-4">
            Built a full-stack LMS with secure authentication, course management,
            and student progress tracking using the MERN stack.
          </p>
          
          <div className="d-flex flex-wrap gap-2 mb-4">
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover mongodb">MongoDB</span>
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover">Express</span>
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover react">React</span>
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover node">Node.js</span>
</div>

          <div className="pt-3 border-top border-secondary border-opacity-25">
            <a href="https://learning-system-ten.vercel.app" className="text-teal fw-bold text-decoration-none hover-white transition-all">
              Live Demo <i className="fa-solid fa-arrow-up-right-from-square ms-2 small"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Project Card 2 */}
      <div className="col-lg-6">
        <div className="project-card h-100 glass border border-secondary p-4 p-md-5 rounded-4 position-relative overflow-hidden">
          <div className="project-badge">Redux</div>
          
          <div className="mb-4">
            <i className="fa-solid fa-layer-group text-teal display-5"></i>
          </div>
          
          <h3 className="h3 fw-bold text-white mb-3">Job Portal</h3>
          <p className="text-secondary lead small mb-4">
            Developed a job portal with dynamic job listings and efficient state 
            management using Redux, enhancing performance and user experience.
          </p>
          
          <div className="d-flex flex-wrap gap-2 mb-4">
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover mongodb">Redux TookKit</span>
  <span className="badge border border-secondary text-secondary px-3 py-2 tech-hover">BootStrap</span>
 
</div>

          <div className="pt-3 border-top border-secondary border-opacity-25">
            <a href="https://job-portal-frontend-five-sigma.vercel.app" className="text-teal fw-bold text-decoration-none hover-white transition-all">
              Live Demo <i className="fa-solid fa-arrow-up-right-from-square ms-2 small"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>



{/* Connect Section */}
<section id="contact" className="py-5 bg-black-depth position-relative overflow-hidden">
  {/* Background Decoration */}
  <div className="position-absolute top-50 start-50 translate-middle bg-teal-blur rounded-circle blur-3xl opacity-10" 
       style={{ width: '500px', height: '500px' }}></div>

  <div className="container py-5 position-relative">
    <div className="text-center mb-5">
      <h2 className="display-3 fw-bolder text-white mb-2">Let's <span className="text-teal">Connect</span></h2>
<p className="text-secondary fs-5">
  Actively seeking opportunities to contribute and grow. Let’s connect to discuss how I can add value to your team or project.
</p>
    </div>

    <div className="row g-4 justify-content-center">
      {/* GitHub Box */}
      <div className="col-6 col-md-3">
        <a href="https://github.com/VyshnaviR77" target="_blank" rel="noreferrer" className="text-decoration-none">
          <div className="connect-box glass border border-secondary p-4 rounded-4 text-center h-100">
            <i className="fa-brands fa-github text-white display-4 mb-3"></i>
            <h5 className="text-white small fw-bold">GitHub</h5>
            <span className="text-secondary extra-small d-block text-truncate">github.com/vyshnavi-r</span>
          </div>
        </a>
      </div>

      {/* LinkedIn Box */}
      <div className="col-6 col-md-3">
        <a href="https://www.linkedin.com/in/vyshnavir7" target="_blank" rel="noreferrer" className="text-decoration-none">
          <div className="connect-box glass border border-secondary p-4 rounded-4 text-center h-100">
            <i className="fa-brands fa-linkedin text-info display-4 mb-3"></i>
            <h5 className="text-white small fw-bold">LinkedIn</h5>
            <span className="text-secondary extra-small d-block text-truncate">in/vyshnavi-mern</span>
          </div>
        </a>
      </div>

      {/* Email Box */}
      <div className="col-6 col-md-3">
        <a href="mailto:vyshnavir7707@gmail.com" className="text-decoration-none">
          <div className="connect-box glass border border-secondary p-4 rounded-4 text-center h-100">
            <i className="fa-solid fa-envelope text-primary display-4 mb-3"></i>
            <h5 className="text-white small fw-bold">Email</h5>
            <span className="text-secondary extra-small d-block text-truncate">vyshnavir7707@gmail.com</span>
          </div>
        </a>
      </div>

      {/* Phone Box */}
      <div className="col-6 col-md-3">
        <a href="tel:8089449259" className="text-decoration-none">
          <div className="connect-box glass border border-secondary p-4 rounded-4 text-center h-100">
            <i className="fa-solid fa-phone text-success display-4 mb-3"></i>
            <h5 className="text-white small fw-bold">Phone</h5>
            <span className="text-secondary extra-small d-block text-truncate">+91 8089449259</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</section>

        
      </div>

      {modalstatus && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content glass border-secondary text-light rounded-4 shadow-lg">
              <div className="modal-header border-secondary p-4">
                <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                  <i className="fa-solid fa-user-graduate text-teal"></i>
                  Education Details
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setmodalstatus(false)}></button>
              </div>
              <div className="modal-body p-4">
                <div className="mb-4">
                  <h4 className="text-teal fw-bold">Bachelor of Technology</h4>
                  <p className="text-white opacity-75 mb-0">Computer Science and Engineering</p>
                  <small className="text-secondary">Graduated: 2025</small>
                </div>
                <div className="mb-4">
                  <h4 className="text-teal fw-bold">Higher Secondary Education (Plus Two)</h4>
  <small className="text-secondary">Completed: 2020</small>
                </div>
                <div className="mb-4">
                  <h4 className="text-teal fw-bold">Secondary School (10th)</h4>
                  <small className="text-secondary">Completed: 2018</small>
                </div>
               
              </div>
             
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;