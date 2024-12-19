import { useState } from "react";

export default function IsInsideApp() {
    const [insideApp, setInsideApp] = useState("")
    const setAndNavigate = (path) => {
        setInsideApp(path)
        return path
    }
    return {insideApp, setAndNavigate }
}