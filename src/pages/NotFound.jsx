import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate =
    useNavigate();

  return (
    <div>
      <h1>404</h1>

      <p>
        Page not found.
      </p>

      <button
        onClick={() =>
          navigate("/")
        }
      >
        بازگشت
      </button>
    </div>
  );
}

export default NotFound;