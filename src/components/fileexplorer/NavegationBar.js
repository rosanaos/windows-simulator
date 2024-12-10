import { Link } from "react-router-dom";
import { addObject, removeObject } from "../../hooks/ManipulateData";

export default function NavegationBar({ currentFolderName, objSelect }) {
  const previusFolder =
    currentFolderName.split("/").slice(0, -1) != ""
      ? currentFolderName
          .split("/")
          .slice(0, -1)
          .reduce((acc, cur) => {
            return acc + "/" + cur;
          })
      : "";

  return (
    <h2 style={{ display: "flex", gap: "1rem" }}>
      <Link to="/fileexplorer">Home</Link>
      <Link to={`/fileexplorer/${previusFolder}`}>Previus</Link>
      <div style={{ marginLeft: "1.5rem" }}>{`C:/${currentFolderName}`}</div>
      <button onClick={() => addObject(currentFolderName)}>Add</button>
      <button
        onClick={() =>
          objSelect ? removeObject(currentFolderName, objSelect) : ""
        }
      >
        Remove
      </button>
    </h2>
  );
}
