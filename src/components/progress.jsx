const Progress = ({ percent }) => {
  return (
    <div className="progress-wrapper">
      <div className="progress-label">
        <span>Progress</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
};

export default Progress;
