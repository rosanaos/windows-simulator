import "./../../styles/WeatherApp.css"
import FetchingAPIData from "../../hooks/FetchingAPIDate";
import AppNav from "./../AppNav";

export default function WeatherApp() {
    const { data, dataLoading } = FetchingAPIData()

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString("pt-PT", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="weatherApp">
            <AppNav appName="Weather App" />
            {dataLoading ? <div>Loading Weather</div> :
                <>
                    <h1>
                        Clima em {data.name}, {data.sys.country}
                    </h1>
                    <p>{data.weather[0].description}</p>
                    <img
                        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                        alt={data.weather[0].description}
                    />
                    <p className="temperature">Temperatura: {data.main.temp}°C</p>
                    <p>Sensação Térmica: {data.main.feels_like}°C</p>
                    <p>Min: {data.main.temp_min}°C | Max: {data.main.temp_max}°C</p>
                    <p className="humidity">Humidade: {data.main.humidity}%</p>
                    <p className="wind">Vento: {data.wind.speed} km/h</p>
                    <div className="sun-info">
                        <p>Nascer do Sol: {formatTime(data.sys.sunrise)}</p>
                        <p>Pôr do Sol: {formatTime(data.sys.sunset)}</p>
                    </div>
                </>
            }
        </div>
    )
}