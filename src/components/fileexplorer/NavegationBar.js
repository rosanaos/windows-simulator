import { Link } from "react-router-dom"
import { addItem, removeLastItem } from "../../hooks/ManipulateData";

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
            <button onClick={() => addItem(currentFolderName)}>Add</button>
            <button onClick={() => removeLastItem()}>Remove</button>
        </h2>
    )
}