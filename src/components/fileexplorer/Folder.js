import "./../../styles/ExplorerFolders.css";
import { ReactComponent as FolderSub } from "./../../images/folder-sub.svg";
import { ReactComponent as FolderNoSub } from "./../../images/folder-nosub.svg";

export default function Folder({
  subfolder,
  handleFolderNavegationClick,
  hadleSelectChanges,
  objSelect,
}) {
  return (
    <div
      className={subfolder.name === objSelect ? "pasta selected" : "pasta"}
      onClick={
        subfolder.name === objSelect
          ? () => handleFolderNavegationClick(subfolder.name)
          : () => hadleSelectChanges(subfolder.name)
      }
    >
      <div>{subfolder.subfolder.length ? <FolderSub /> : <FolderNoSub />}</div>
      <div>{subfolder.name}</div>
    </div>
  );
}
