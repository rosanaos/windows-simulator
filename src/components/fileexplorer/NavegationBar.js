import { Link } from "react-router-dom"

export default function NavegationBar({ currentFolderName }) {
    const previusFolder = currentFolderName.split("/").slice(0, -1) != "" ? 
    currentFolderName.split("/").slice(0, -1).reduce((acc, cur) => {
        return acc + "/" + cur
    }) : "";

    return (
        <h2 style={{display: "flex", gap: "1rem"}}>
            <Link to="/fileexplorer">Home</Link>
            <Link to={`/fileexplorer/${previusFolder}`}>Previus</Link>
            <div style={{marginLeft: "1.5rem"}}>{`C:/${currentFolderName}`}</div>
        </h2>
    )
}