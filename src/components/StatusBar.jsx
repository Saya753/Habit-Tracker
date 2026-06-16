function StatusBar({
  done,
  total
}) {
  return (
    <div className="status-bar">
      {done} out of {total} habits have been completed.
    </div>
  );
}

export default StatusBar;