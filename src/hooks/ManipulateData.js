export async function addObject(currentFolderName, inputValue) {
  const requestBody = {
    userPath: currentFolderName,
    newObject: { name: inputValue, subfolder: [] },
  };

  if (requestBody["newObject"]["name"]) {
    try {
      const response = await fetch("/backend-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        console.log("Item adicionado com sucesso");
      } else {
        console.error("Erro ao adicionar o item");
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  }
  return;
}
export const removeObject = async (currentFolderName, objSelect) => {
  const removeObject = {
    userPath: currentFolderName,
    deleteObject: objSelect,
  };

  try {
    const response = await fetch("/backend-data", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(removeObject),
    });

    if (response.ok) {
      console.log("Último item removido com sucesso");
    } else {
      console.error("Erro ao remover o item");
    }
  } catch (error) {
    console.error("Erro:", error);
  }
};
