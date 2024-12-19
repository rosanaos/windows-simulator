import "./../../styles/WindowsBar.css";
import { ReactComponent as FolderSub } from "./../../images/folder-sub.svg";
import { Link } from "react-router-dom";
import Weather from "./weather";
import Clock from "./clock";
import IsInsideApp from "../../hooks/IsInsideApp";

export default function WindowsBar() {
  const {insideApp, setAndNavigate} = IsInsideApp()

  return (
    <section className="windowsbar">
      <Weather />
      <div className="widgets">
        <Link onClick={() => insideApp === "/fileexplorer" ? setAndNavigate("/"): setAndNavigate("/fileexplorer") } to={insideApp} >
          <FolderSub />
        </Link>
      </div>
      <Clock />
    </section>
  );
}
