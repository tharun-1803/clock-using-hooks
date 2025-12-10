import { useState } from "react"
import Clock from "./components/Clock"
import "./App.css"

const App=()=>{
    const[status,setStatus]=useState(false)

    const onToggle=()=>{
        setStatus(status=>!status)
    }

    return(
        <div className="main-container">
            <button className="btn" onClick={onToggle}>
                {status ? "Hide Clock":"Show Clock"}
            </button>
            {status && <Clock/>}
        </div>
    )
}

export default App