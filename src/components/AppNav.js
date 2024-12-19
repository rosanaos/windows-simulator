import { Link } from "react-router-dom";
import IsInsideApp from "../hooks/IsInsideApp";

export default function AppNav({ appName }) {
  const { insideApp, setAndNavigate } = IsInsideApp();
  return (
    <div className="appNav">
      <div></div>
      <div className="windowapp">{appName}</div>
      <div className="appnav-close">
        <Link
          className="icon-close"
          onClick={() => (insideApp !== "" ? setAndNavigate("/") : null)}
          to="/"
        ></Link>
      </div>
    </div>
  );
}
