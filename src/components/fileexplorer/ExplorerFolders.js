import { useState } from "react";
import "./../../styles/ExplorerFolders.css";
import { FolderNavegationSystem } from "../../hooks/FolderNavegationSystem";
import Nofile from "./NoFile";
import NavegationBar from "./NavegationBar";
import Folder from "./Folder";
import AppNav from "../AppNav";

export default function ExplorerFolders({ folders }) {
  const { currentFolderName, currentFolder, handleFolderNavegationClick } =
    FolderNavegationSystem(folders);

  const [objSelect, setObjSelect] = useState(null);
  const hadleSelectChanges = (selecting) => {
    setObjSelect(selecting);
  };

  return (
    <div className="fileexplorer">
      {currentFolder.length !== 0 ? (
        <>
          <AppNav appName="File Explorer" />
          <NavegationBar
            currentFolderName={currentFolderName}
            objSelect={objSelect}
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
