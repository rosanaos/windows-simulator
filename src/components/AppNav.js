import { Link } from "react-router-dom";

export default function AppNav({ appName }) {
  return (
    <div className="appNav">
      <div></div>
      <div className="windowapp">{appName}</div>
      <div className="appnav-close">
        < Link className="icon-close" to="/"></Link>
      </div>
    </div>
  );
}
