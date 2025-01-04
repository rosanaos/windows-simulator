import { useParams, useNavigate } from "react-router-dom";

export function FolderNavegationSystem(folders) {
  const { "*": currentFolderName } = useParams();
  const navigate = useNavigate();

  const handleFolderNavegationClick = (subfolderName) => {
    if (currentFolderName) {
      navigate(`/fileexplorer/${currentFolderName}/${subfolderName}`);
    } else {
      navigate(`/fileexplorer/${subfolderName}`);
    }
  };

  const currentFolder = currentFolderName
    ? currentFolderName.split("/").reduce((acc, segment) => {
        return acc?.find((item) => item.name === segment)?.subfolder || [];
      }, folders)
    : folders;

  return {
    currentFolderName,
    currentFolder,
    handleFolderNavegationClick,
  };
}
