import { useState } from "react";
import "./../../styles/ExplorerFolders.css";
import FetchingDataHandler from "../../hooks/FetchingData";
import { FolderNavegationSystem } from "../../hooks/FolderNavegationSystem";
import Nofile from "./NoFile";
import NavegationBar from "./NavegationBar";
import Folder from "./Folder";
import AppNav from "../AppNav";

export default function ExplorerFolders() {
  const [objSelect, setObjSelect] = useState(null);
  const hadleSelectChanges = (selecting) => {
    setObjSelect(selecting);
  };

  const { files: folders, loading } = FetchingDataHandler();
  const { currentFolderName, currentFolder, handleFolderNavegationClick } =
    FolderNavegationSystem(folders);

  return (
    <div className="fileexplorer">
      {loading ? (
        <div>Working on it...</div>
      ) : currentFolder.length !== 0 ? (
        <>
          <AppNav appName="File Explorer" />
          <NavegationBar
            currentFolderName={currentFolderName}
            objSelect={objSelect}
            folders={folders}
          />
          <div className="pastas">
            {currentFolder.map((subfolder) => (
              <Folder
                key={subfolder.name}
                subfolder={subfolder}
                handleFolderNavegationClick={handleFolderNavegationClick}
                hadleSelectChanges={hadleSelectChanges}
                objSelect={objSelect}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <AppNav appName="File Explorer" />
          <NavegationBar currentFolderName={currentFolderName} />
          <Nofile />
        </>
      )}
    </div>
  );
}
