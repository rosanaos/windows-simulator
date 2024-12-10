import { useState } from "react";
import "./../../styles/ExplorerFolders.css";
import { FolderNavegatonSystem } from "../../hooks/FolderNavegationSystem";
import Nofile from "./NoFile";
import NavegationBar from "./NavegationBar";
import Folder from "./Folder";

export default function ExplorerFolders({ folders }) {
  const { currentFolderName, currentFolder, handleFolderNavegationClick } =
    FolderNavegatonSystem(folders);

  const [objSelect, setObjSelect] = useState(null);
  const hadleSelectChanges = (selecting) => {
    setObjSelect(selecting);
  };

  return (
    <div className="fileexplorer">
      {currentFolder.length !== 0 ? (
        <>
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
          <NavegationBar currentFolderName={currentFolderName} />
          <Nofile />
        </>
      )}
    </div>
  );
}
