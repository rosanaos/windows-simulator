import "./../../styles/ExplorerFolders.css";

export default function Folder({
  subfolder,
  handleFolderNavegationClick,
  hadleSelectChanges,
  objSelect,
}) {
  return (
    <div
      className="pasta"
      style={subfolder.name === objSelect ? { background: "lightblue" } : {}}
      onClick={
        subfolder.name === objSelect
          ? () => handleFolderNavegationClick(subfolder.name)
          : () => hadleSelectChanges(subfolder.name)
      }
    >
      <div className="icon"></div>
      <div>{subfolder.name}</div>
    </div>
  );
}
