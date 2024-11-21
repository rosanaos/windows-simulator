import { useParams, useNavigate } from "react-router-dom";

export function FolderNavegatonSystem(folders) {
  const { "*": currentFolderName } = useParams(); // Captura a estrutura hierárquica da URL
  const navigate = useNavigate();

  // Função para navegar para subpastas
  const handleFolderNavegationClick = (subfolderName, goHome = false) => {
    if (currentFolderName && !goHome) {
      navigate(`/${currentFolderName}/${subfolderName}`);
    } else {
      navigate(`/${subfolderName}`);
    }
  };

  // Obter a pasta atual com base na URL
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
