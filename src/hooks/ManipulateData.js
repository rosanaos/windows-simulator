export async function addItem(currentFolderName){
    const newItem = { name: prompt(), "subfolder": [] };
    const requestBody = { 
        userPath: currentFolderName,
        newObject: newItem
    }
    if(newItem["name"]) {
        try {
            const response = await fetch("/api", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });
      
          if (response.ok) {
                console.log('Item adicionado com sucesso');
            } else {
                console.error('Erro ao adicionar o item');
            }
        } catch (error) {
          console.error('Erro:', error);
        }
    }
    return
  };
export const removeLastItem = async () => {
    try {
        const response = await fetch('/backend-data', {
            method: 'DELETE',
        });

        if (response.ok) {
            console.log('Último item removido com sucesso');
        } else {
            console.error('Erro ao remover o item');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
};
  