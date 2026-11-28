import { useState } from 'react'
import './Sidebar.css'
import {
    LayoutDashboard,
    Activity,
    AlertCircle,
    Settings
} from 'lucide-react'

function Sidebar(){
    const [selected, setSelected] = useState("Overview")
    return<>
    <div className="Container">
        <div className="Brand">
    <h2>PulseOps</h2>
</div>
        <div className="Buttons">
            
        <button
    className={`Each ${selected === "Overview" ? "selected" : ""}`}
    onClick={() => setSelected("Overview")}
>
    <LayoutDashboard size={20} />
    Overview
</button>

<button
    className={`Each ${selected === "Monitors" ? "selected" : ""}`}
    onClick={() => setSelected("Monitors")}
>
    <Activity size={20} />
    Monitors
</button>

<button
    className={`Each ${selected === "Incidents" ? "selected" : ""}`}
    onClick={() => setSelected("Incidents")}
>
    <AlertCircle size={20} />
    Incidents
</button>

<button
    className={`Each ${selected === "Settings" ? "selected" : ""}`}
    onClick={() => setSelected("Settings")}
>
    <Settings size={20} />
    Settings
</button>

    </div>
    </div>
    </>

}
export default Sidebar;