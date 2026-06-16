function ProgressBar({
  percentage
}) {
  return (
    <div className="progress">
      <div
        className="fill"
        style={{
          width: `${percentage}%`
        }}
      />
    </div>
  );
}

export default ProgressBar;