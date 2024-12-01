import { Link } from "react-router-dom"
import Weather from "./weather"
import Clock from "./clock"
import "./../../styles/WindowsBar.css"

export default function WindowsBar() {
    return (
        <section className="windowsbar">
            <Weather />
            <div>
                <Link to="/fileexplorer">explorer</Link>
            </div>
            <Clock />
        </section>
    )
}