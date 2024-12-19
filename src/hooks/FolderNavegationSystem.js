import { useParams, useNavigate } from "react-router-dom";

export function FolderNavegationSystem(folders) {
  const { "*": currentFolderName } = useParams(); // Captura a estrutura hierárquica da URL
  const navigate = useNavigate();

  // Função para navegar para subpastas
  const handleFolderNavegationClick = (subfolderName) => {
    if (currentFolderName) {
      navigate(`/fileexplorer/${currentFolderName}/${subfolderName}`);
    } else {
      navigate(`/fileexplorer/${subfolderName}`);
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
