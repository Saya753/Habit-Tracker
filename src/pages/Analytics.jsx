import StatusBar from "../components/StatusBar";
import ProgressBar from "../components/ProgressBar";

function Analytics({
  habits
}) {
  const total =
    habits.length;

  const completed =
    habits.filter(
      h => h.completed
    ).length;

  const remaining =
    total - completed;

  const percentage =
    total === 0
      ? 0
      : Math.round(
          (completed / total) *
            100
        );

  return (
    <div className="page">
      <h2>Analytics</h2>

      <p>
        Total: {total}
      </p>

      <p>
        Completed: {completed}
      </p>

      <p>
        Remaining: {remaining}
      </p>

      <p>
        Progress: {percentage}%
      </p>

      <ProgressBar
        percentage={percentage}
      />

      <StatusBar
        done={completed}
        total={total}
      />
    </div>
  );
}

export default Analytics;