const express = require("express");
const fs = require("fs").promises; // Using the promises API for async/await support
const path = require("path");

const app = express();
const PORT = 5000;

// Middleware for parsing JSON
app.use(express.json());

// Path to your JSON file (use path.join for better cross-platform compatibility)
const jsonFilePath = path.join(__dirname, "./../frontend/public/data.json");

// GET endpoint to return the JSON data
app.get("/backend-data", async (req, res) => {
  try {
    const data = await fs.readFile(jsonFilePath, "utf8");
    res.json(JSON.parse(data));
  } catch (err) {
    console.error(err);
    res.status(500).send("Error reading the file");
  }
});

function addObjectToPath(data, pathArray, newObject) {
  if (pathArray.length === 0) {
    data.push(newObject);
  } else {
    const currentName = pathArray[0];
    const remainingPath = pathArray.slice(1);

    for (const item of data) {
      if (item.name === currentName) {
        if (remainingPath.length === 0) {
          item.subfolder.push(newObject);
          return;
        } else {
          addObjectToPath(item.subfolder, remainingPath, newObject);
          return;
        }
      }
    }
    throw new Error(`Path not found: ${currentName}`);
  }
}

app.post("/backend-data", async (req, res) => {
  const { userPath, newObject } = req.body;

  try {
    const data = await fs.readFile(jsonFilePath, "utf8");
    const jsonData = JSON.parse(data);
    const pathArray = userPath ? userPath.split("/") : [];

    // Add the new object
    addObjectToPath(jsonData, pathArray, newObject);

    // Save updated JSON back to the file
    await fs.writeFile(jsonFilePath, JSON.stringify(jsonData, null, 2), "utf8");

    // Envie a resposta e termine a execução
    return res.status(200).json({ message: "Object added successfully" });
  } catch (error) {
    console.error("Error:", error);
    // Em caso de erro, envie a resposta de erro e termine a execução
    return res.status(500).json({ error: error.message });
  }
});

// DELETE endpoint to remove the last item from the JSON
app.delete("/backend-data", async (req, res) => {
  try {
    const data = await fs.readFile(jsonFilePath, "utf8");
    const jsonData = JSON.parse(data);
    jsonData.pop(); // Remove the last item

    await fs.writeFile(jsonFilePath, JSON.stringify(jsonData, null, 2), "utf8");

    res.status(200).send("Last item removed successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error handling the file");
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
