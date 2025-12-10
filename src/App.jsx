

import './App.css';
import profileImg from './assets/profile.jpeg';
import resume from './assets/shanmukhi.pdf';
import { useState } from 'react';


function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div style={{ background: '#fff', minHeight: '100vh', color: '#222' }}>
      {/* External CSS and fonts */}
      <link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Montserrat" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
      <style>{`
        body, h1,h2,h3,h4,h5,h6 {font-family: 'Montserrat', sans-serif; color: #222;}
        .w3-row-padding img {margin-bottom: 12px}
        .w3-sidebar {
          width: 120px;
          background: #fff;
          border-right: 1px solid #eee;
          box-shadow: 2px 0 8px 0 rgba(0,0,0,0.03);
        }
        .w3-sidebar a, .w3-sidebar p, .w3-sidebar i {
          color: #222 !important;
        }
        .w3-sidebar a.w3-black, .w3-sidebar a.w3-hover-black:hover {
          background: #f0f0f0 !important;
          color: #1a73e8 !important;
        }
        .w3-sidebar a.w3-black p, .w3-sidebar a.w3-hover-black:hover p {
          color: #1a73e8 !important;
        }
        #main {margin-left: 120px}
        @media only screen and (max-width: 600px) {#main {margin-left: 0}}
      `}</style>

      {/* Sidebar */}
      <nav className="w3-sidebar w3-bar-block w3-small w3-hide-small w3-center">
        <img src={profileImg} style={{width: '100%', borderRadius: '50%', marginTop: 16, marginBottom: 8, border: '2px solid #eee'}} alt="Avatar" />
        <a href="#" className="w3-bar-item w3-button w3-padding-large w3-black">
          <i className="fa fa-home w3-xxlarge"></i>
          <p style={{fontWeight: 600}}>HOME</p>
        </a>
        <a href="#about" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
          <i className="fa fa-user w3-xxlarge"></i>
          <p style={{fontWeight: 600}}>ABOUT</p>
        </a>
        <a href="#contact" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
          <i className="fa fa-envelope w3-xxlarge"></i>
          <p style={{fontWeight: 600}}>CONTACT</p>
        </a>
      </nav>

      {/* Navbar for small screens with hamburger */}
      <div className="w3-top w3-hide-large w3-hide-medium" id="myNavbar">
        <div className="w3-bar w3-white w3-opacity w3-hover-opacity-off w3-center w3-small" style={{borderBottom: '1px solid #eee', position: 'relative', height: 44, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 48}}>
          <button
            aria-label="Open navigation menu"
            style={{
              background: 'none',
              border: 'none',
              fontSize: 28,
              color: '#1a73e8',
              zIndex: 2,
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44
            }}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            <i className="fa fa-bars"></i>
          </button>
        </div>
        {/* Slide-down menu */}
        {mobileNavOpen && (
          <div style={{
            background: '#fff',
            borderBottom: '1px solid #eee',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            textAlign: 'center',
            position: 'absolute',
            top: 44,
            left: 0,
            width: '100%',
            zIndex: 10,
            paddingTop: 8,
            paddingBottom: 8
          }}>
            <a href="#" className="w3-bar-item w3-button" style={{display: 'block', color: '#1a73e8', fontWeight: 600, padding: '14px 0'}} onClick={() => setMobileNavOpen(false)}>HOME</a>
            <a href="#about" className="w3-bar-item w3-button" style={{display: 'block', color: '#1a73e8', fontWeight: 600, padding: '14px 0'}} onClick={() => setMobileNavOpen(false)}>ABOUT</a>
            <a href="#contact" className="w3-bar-item w3-button" style={{display: 'block', color: '#1a73e8', fontWeight: 600, padding: '14px 0'}} onClick={() => setMobileNavOpen(false)}>CONTACT</a>
          </div>
        )}
      </div>

      {/* Main Content (restored W3CSS version) */}
      <div className="w3-padding-large" id="main">
        {/* Header/Home */}
        <header className="w3-container w3-padding-32 w3-center" id="home">
          <h1 className="w3-jumbo" style={{color: '#1a73e8'}}>Shanmukhi Devi Yadlapalli</h1>
          <p style={{color: '#444'}}>Full Stack web Developer</p>
        </header>

        {/* About Section */}
        <div className="w3-content w3-justify w3-padding-64" id="about" style={{color: '#333'}}>
          <h2 className="w3-text-grey" style={{color: '#1a73e8'}}>ABOUT</h2>
          <hr style={{width: '200px'}} className="w3-opacity" />
          <p>I'm a BCA student at GITAM University with a strong foundation in programming and a keen interest in building efficient, user-friendly web applications. Skilled in Core Java, Python, C++, and modern web technologies like React.js, Node.js, and Express.js, I enjoy transforming ideas into practical solutions.
            I have built projects like a dynamic Food Recipe Finder and a React-based To-Do App, showcasing my ability to integrate APIs and manage front-end design.
          </p>

          {/* Education Section */}
          <div className="w3-content w3-padding-64" id="education">
            <h3 className="w3-padding-16" style={{color: '#1a73e8'}}>EDUCATION</h3>
            <p><strong>BCA (Bachelors of Computer Applications)</strong> – 9.1 (CGPA)<br />
              GITAM University, Visakhapatnam<br />
              <span style={{fontStyle: 'italic'}}>2023 – 2026</span>
            </p>
            <p><strong>Intermediate Education</strong> – 9.5 (CGPA)<br />
              Sasi Junior College, Nidadavole<br />
              <span style={{fontStyle: 'italic'}}>2020 – 2022</span>
            </p>
            <p><strong>Secondary School Certificate</strong> – 84%<br />
              Sasi E.M High School, Nidadavole<br />
              <span style={{fontStyle: 'italic'}}>2019 - 2020</span>
            </p>
          </div>
        <br />

          <h3 className="w3-padding-16" style={{color: '#1a73e8'}}>My Skills</h3>
          <p className="w3-wide">Core java</p>
          <div className="w3-white" style={{border: '1px solid #eee', borderRadius: 6}}>
            <div className="w3-dark-grey" style={{height: '28px', width: '95%', background: '#1a73e8'}}></div>
          </div>
          <p className="w3-wide">ReactJs</p>
          <div className="w3-white" style={{border: '1px solid #eee', borderRadius: 6}}>
            <div className="w3-dark-grey" style={{height: '28px', width: '85%', background: '#1a73e8'}}></div>
          </div>
          <p className="w3-wide">HTML</p>
          <div className="w3-white" style={{border: '1px solid #eee', borderRadius: 6}}>
            <div className="w3-dark-grey" style={{height: '28px', width: '80%', background: '#1a73e8'}}></div>
          </div>
          <p className="w3-wide">Web application</p>
          <div className="w3-white" style={{border: '1px solid #eee', borderRadius: 6}}>
            <div className="w3-dark-grey" style={{height: '28px', width: '80%', background: '#1a73e8'}}></div>
          </div><br />

          <a className="w3-button w3-light-grey w3-padding-large w3-section fa fa-download"
            href={resume}
            download="Shanmukhi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{color: '#1a73e8', border: '1px solid #1a73e8', fontWeight: 600}}
          >Download Resume</a>

          {/* Academic Projects */}
          <div className="w3-content w3-padding-64" id="projects">
            <h3 className="w3-padding-16" style={{color: '#1a73e8'}}>ACADEMIC PROJECTS</h3>
            <div className="w3-container w3-padding-32">
              <h3 style={{fontStyle: 'italic'}}>Simple To-Do App</h3>
              <p>A lightweight and user-friendly to-do list application built with React.js for task management.</p>
              <p><strong>Tech Stack:</strong> <span style={{color: '#1a73e8'}}>React</span>, <span style={{color: '#1a73e8'}}>Tailwind CSS</span>, <span style={{color: '#1a73e8'}}>HTML</span>, <span style={{color: '#1a73e8'}}>CSS</span>, <span style={{color: '#1a73e8'}}>JavaScript</span></p>
              <p><a href="https://github.com/Shanmkhi092004/todoapp" target="_blank" rel="noopener noreferrer" className="w3-button w3-light-grey" style={{color: '#1a73e8', border: '1px solid #1a73e8', fontWeight: 600}}>View on GitHub</a></p>
            </div>
            <div className="w3-container w3-padding-32">
              <h3 style={{fontStyle: 'italic'}}>Food Recipe</h3>
              <p>A dynamic web application that fetches and displays food recipes based on user input using a public API.</p>
              <p><strong>Tech Stack:</strong> <span style={{color: '#1a73e8'}}>React</span>, <span style={{color: '#1a73e8'}}>HTML</span>, <span style={{color: '#1a73e8'}}>CSS</span>, <span style={{color: '#1a73e8'}}>JavaScript (ES6+)</span></p>
              <p><a href="https://github.com/Shanmkhi092004/foodapp" target="_blank" rel="noopener noreferrer" className="w3-button w3-light-grey" style={{color: '#1a73e8', border: '1px solid #1a73e8', fontWeight: 600}}>View on GitHub</a></p>
            </div>
          </div>

           {/* Certification section */}
           <div className="w3-content w3-padding-64" id="projects">
            <h3 className="w3-padding-16" style={{color: '#1a73e8'}}>CERTIFICATION</h3>
            <ul style={{listStyleType: 'square', paddingLeft: 20}}>
                <li style={{marginBottom: 10}}>Introduction to Frontend Development - Certified by Meta</li>
                <li style={{marginBottom: 10}}>Fundamentals of Java Programming - Certified by Coursera</li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="w3-padding-64 w3-content" id="contact" style={{color: '#333'}}>
            <h2 className="w3-text-grey" style={{color: '#1a73e8'}}>Contact Me</h2>
            <hr style={{width: '200px'}} className="w3-opacity" />

            <div className="w3-section">
              <p><i className="fa fa-map-marker fa-fw w3-text-primary w3-xxlarge w3-margin-right" style={{color: '#1a73e8'}}></i> Kalavalapalli, India</p>
              <p><i className="fa fa-phone fa-fw w3-text-primary w3-xxlarge w3-margin-right" style={{color: '#1a73e8'}}></i> Phone: +91 9573570459</p>
              <p><i className="fa fa-envelope fa-fw w3-text-primary w3-xxlarge w3-margin-right" style={{color: '#1a73e8'}}></i> Email: shanmukhi.yadlapalli09@gmail.com</p>
            </div><br />
          </div>
        </div>

        {/* Footer */}
        <footer className="w3-content w3-xlarge" style={{color: '#1a73e8'}}>
          <i className="fa fa-instagram w3-hover-opacity" style={{marginRight: '16px'}}></i>
          <a href="https://www.linkedin.com/in/shanmukhi-yadlapalli-51b3a6293/" aria-label="LinkedIn Profile" target="_blank" rel="noopener noreferrer" className="w3-hover-opacity" style={{textDecoration: 'none', color: '#1a73e8'}}>
            <i className="fa fa-linkedin w3-hover-opacity" style={{marginRight: '8px'}}></i>
            <span className="w3-hide">LinkedIn Profile</span>
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
