import { FolderNavegatonSystem } from "../../hooks/FolderNavegationSystem";
import Nofile from "./NoFile";
import NavegationBar from "./NavegationBar";
import "./../../styles/ExplorerFolders.css";
import Folder from "./Folder";

export default function ExplorerFolders({ folders }) {
  const { currentFolderName, currentFolder, handleFolderNavegationClick } =
    FolderNavegatonSystem(folders);

  return (
    <div className="fileexplorer">
      {currentFolder.length !== 0 ? (
        <div>
          <NavegationBar currentFolderName={currentFolderName} />
          <div className="pastas">
            {currentFolder.map((subfolder) => (
              <Folder
                key={subfolder.name}
                subfolder={subfolder}
                handleFolderNavegationClick={handleFolderNavegationClick}
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          <NavegationBar currentFolderName={currentFolderName} />
          <Nofile />
        </>
      )}
    </div>
  );
}
