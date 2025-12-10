import { useState, useEffect } from "react"
import "./index.css"

const Clock=()=>{
    const[date,setDate]=useState(new Date())

    useEffect(()=>{
        const timerId=setInterval(()=>{
            setDate(new Date())
        },1000)
        console.log("Effect executed")

        return ()=>{
            clearInterval(timerId)
            console.log("Cleanup Function executed")
        }
    },[])

    return(
        <div className="clock-container">
            <h1 className="heading">Clock</h1>
            <img src="https://assets.ccbp.in/frontend/hooks/clock-img.png" alt="clock" className="clock-img"/>
            <h1 className="time">{date.toLocaleTimeString()}</h1>
        </div>
    )
}

export default Clock