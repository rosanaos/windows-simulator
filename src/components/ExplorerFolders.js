import { FolderNavegatonSystem } from "../hooks/FolderNavegationSystem";
import Nofile from "./NoFile";
import NavegationBar from "./NavegationBar";
import './../styles/ExplorerFolders.css';

export default function ExplorerFolders({ folders }) {
  const { currentFolderName, currentFolder, handleFolderNavegationClick } = FolderNavegatonSystem(folders);

  return (
    <div className="fileexplorer">
        {currentFolder.length !== 0 ? (
          <div>
            <NavegationBar  currentFolderName={currentFolderName} />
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
          <>
            <NavegationBar  currentFolderName={currentFolderName} />
            <Nofile />
          </>
        )}
    </div>
  );
}
