import './TeacherProfile.css';

function TeacherProfile({ name, expertise, availability }) {
  return (
    <div className="teacher-profile card">
      <div className="card-header">
        <span className="icon">👩‍🏫</span>
        <h2>Teacher</h2>
      </div>
      <div className="card-body">
        <div className="info-row">
          <span className="label">const name =</span>
          <span className="value">"{name}"</span>
        </div>
        <div className="info-row">
          <span className="label">const expertise =</span>
          <span className="value">"{expertise}"</span>
        </div>
        <div className="info-row">
          <span className="label">const status =</span>
          <span className="value">"{availability}"</span>
        </div>
      </div>
      <div className="status">
        <span className="status-dot active"></span>
        Available to help
      </div>
    </div>
  );
}

export default TeacherProfile;
