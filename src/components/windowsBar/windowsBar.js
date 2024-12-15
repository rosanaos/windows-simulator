import "./../../styles/WindowsBar.css";
import { Link } from "react-router-dom";
import Weather from "./weather";
import Clock from "./clock";
import { ReactComponent as FolderSub } from "./../../images/folder-sub.svg";

export default function WindowsBar() {
  return (
    <section className="windowsbar">
      <Weather />
      <div className="widgets">
        <Link to="/fileexplorer">
          <FolderSub />
        </Link>
      </div>
      <Clock />
    </section>
  );
}
