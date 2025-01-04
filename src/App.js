import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExplorerFolders from "./components/fileexplorer/ExplorerFolders";
import WindowsBar from "./components/windowsBar/windowsBar";
import WeatherApp from "./components/weatherapp/WeatherApp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={null} />
        <Route path="/fileexplorer/*" element={<ExplorerFolders />} />
        <Route path="/weatherapp" element={<WeatherApp />} />
      </Routes>
      <WindowsBar />
    </BrowserRouter>
  );
}

export default App;
