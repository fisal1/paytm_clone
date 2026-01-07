import { Link } from "react-router-dom";

export function ButtonWarning({ label, buttonText, exlink }) {
  return (
    <div className="text-slate-500 text-sm">
      {label}{" "}
      <Link to={exlink} className="text-gray-600 underline">
        {buttonText}
      </Link>
    </div>
  );
}
