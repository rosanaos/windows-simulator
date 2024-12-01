import { useState } from "react"
import { Link } from "react-router-dom"
import FetchingAPIData from "../hooks/FetchingAPIDate"
import "./../styles/WindowsBar.css"

export default function WindowsBar() {
    const { data, dataLoading } = FetchingAPIData()
    const [date, setDate] = useState("")
    const [time, setTime] = useState("")

    setInterval(() => {
        const now = new Date()
        const hours = now.getHours().toString().padStart(2, '0')
        const minutes = now.getMinutes().toString().padStart(2, '0')

        setDate(`${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`)
        setTime(`${hours}:${minutes}`)
    }, 1000)

    return (
        <section className="windowsbar">
            <div className="weather">
                {dataLoading ? <div>Loading Weather</div> :
                <>
                    <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt={data.weather[0].description} />
                    <div>
                        <div>{data.name}</div>
                        <div>{data.main.temp}°C</div>
                    </div>
                </>
                }
            </div>
            <div>
                <Link to="/fileexplorer">explorer</Link>
            </div>
            <div style={{textAlign:"center", margin:"0.5rem"}}>
                <div>{date}</div>
                <div>{time}</div>
            </div>
        </section>
    )
}