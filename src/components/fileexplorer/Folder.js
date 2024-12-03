import Selection from "./../../hooks/Selection";
import "./../../styles/ExplorerFolders.css";

export default function Folder({ subfolder, handleFolderNavegationClick }) {
  const { select, hadleSelectChanges } = Selection();

  return (
    <div
      className="pasta"
      style={subfolder.name === select ? { background: "blue" } : {}}
      onClick={
        select === subfolder.name
          ? () => handleFolderNavegationClick(subfolder.name)
          : () => hadleSelectChanges(subfolder.name)
      }
    >
      <div className="icon"></div>
      <div>{subfolder.name}</div>
    </div>
  );
}
