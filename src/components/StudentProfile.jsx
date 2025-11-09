import './StudentProfile.css';

function StudentProfile({ name, level, currentTopic }) {
  return (
    <div className="student-profile card">
      <div className="card-header">
        <span className="icon">👨‍💻</span>
        <h2>Student</h2>
      </div>
      <div className="card-body">
        <div className="info-row">
          <span className="label">const name =</span>
          <span className="value">"{name}"</span>
        </div>
        <div className="info-row">
          <span className="label">const level =</span>
          <span className="value">"{level}"</span>
        </div>
        <div className="info-row">
          <span className="label">const learning =</span>
          <span className="value">"{currentTopic}"</span>
        </div>
      </div>
      <div className="status">
        <span className="status-dot active"></span>
        Ready to learn
      </div>
    </div>
  );
}

export default StudentProfile;
