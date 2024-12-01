import { useEffect, useState } from "react";

export default function FetchingAPIData() {
    const [dataLoading, setDataLoading] = useState(true)
    const [data, setData] = useState(null)
    const [lat, setLat] = useState(null)
    const [lon, setLon] = useState(null)

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
            const { latitude, longitude } = position.coords;
            if (latitude !== lat & longitude !== lon) {
                setLat(latitude)
                setLon(longitude)
            }
        },
        (error) => {
            console.error("Erro ao obter localização:", error);
        })
    } else {
        console.error("Geolocalização não é suportada pelo navegador.");
    }

    useEffect(() => {
        if (lat && lon) {
            const fetchWeather = () => {
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.REACT_APP_API_KEY_OPENWEATHER}`;

                fetch(url)
                    .then((response) => response.json())
                    .then((data) => {
                        setData(data);
                        setDataLoading(false);
                    })
                    .catch((error) => console.error("Error:", error))
            };

            fetchWeather();
            const intervalId = setInterval(fetchWeather, 30000)
            return () => clearInterval(intervalId)
        }
    }, [lat, lon])

    return {
        data,
        dataLoading
    }
}