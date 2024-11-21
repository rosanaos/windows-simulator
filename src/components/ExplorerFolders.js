import { Link } from "react-router-dom";
import { FolderNavegatonSystem } from "../hooks/FolderNavegationSystem";
import './../styles/ExplorerFolders.css';

export default function ExplorerFolders({ folders }) {
  const { currentFolderName, currentFolder, handleFolderNavegationClick } = FolderNavegatonSystem(folders);

  return (
    <div className="fileexplorer">
        {currentFolder.length !== 0 ? (
          <div>
            <h2>{`C:/${currentFolderName}`}</h2>
            <div className="pastas">
                {currentFolder.map((subfolder) => (
                  <div
                    key={subfolder.id}
                    className="pasta"
                    onClick={() => subfolder.name === "Mario" ? subfolder.name = "Vera" : handleFolderNavegationClick(subfolder.name, false)}
                  >
                    <div className="icon"></div>
                    <div>{subfolder.name}</div>
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <Link to="/">
            There are no folders or files here. Try creating a folder.
          </Link>
        )}
    </div>
  );
}
