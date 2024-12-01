import FetchingAPIData from "../../hooks/FetchingAPIDate"

export default function Weather() {
    const { data, dataLoading } = FetchingAPIData()
    return (
        <>
            {dataLoading ? <div>Loading Weather</div> :
                <div className="weather">
                    <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt={data.weather[0].description} />
                    <div>
                        <div>{data.name}</div>
                        <div>{data.main.temp}°C</div>
                    </div>
                </div>
            }
        </>
    )
}