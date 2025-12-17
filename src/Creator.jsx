import './Creator.css';

function Creator() {
  return (
    <div className="creator-view">
      <div className="creator-container">
        <h1 className="creator-title">Project Information</h1>
        
        <div className="creator-card">
          <div className="creator-section">
            <h2>Course</h2>
            <p className="course-name">CS3870 Secure Web Development</p>
            <p className="semester">Fall 2025</p>
          </div>

          <div className="creator-section">
            <h2>Creators</h2>
            <div className="creator-info">
              <div className="creator-person">
                <p className="name">Noah Lopez</p>
                <a href="mailto:lopezno@uwplatt.edu" className="email">lopezno@uwplatt.edu</a>
              </div>
              <div className="creator-person">
                <p className="name">Bryan Kabore</p>
                <a href="mailto:lopezno@uwplatt.edu" className="email">kaborebr@uwplatt.edu</a>
              </div>
            </div>
          </div>

          <div className="creator-section">
            <h2>Instructor</h2>
            <div className="creator-person">
              <p className="name">Dr. Abraham Aldaco</p>
              <a href="mailto:aldacoa@uwplatt.edu" className="email">aldacoa@uwplatt.edu</a>
            </div>
          </div>

          <div className="creator-section">
            <h2>Project</h2>
            <p className="project-desc">
              Stella Maris Clinic - A comprehensive healthcare clinic management system 
              featuring appointment booking, email notifications, and patient management.
            </p>
          </div>
        </div>

        <div className="creator-date">
          December 2025
        </div>
      </div>
    </div>
  );
}

export default Creator;
