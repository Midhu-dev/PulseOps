import { Routes, Route } from 'react-router-dom'
import Dashboard from '../Components/Dashboard/Dashboard'
import MonitorDetails from '../Layouts/MonitorDetails'
import CurrentlyDown from '../Layouts/CurrentlyDown/CurrentlyDown'
function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/monitors/:id" element={<MonitorDetails />} />
            <Route path="/currently-down" element={<CurrentlyDown />} />
        </Routes>
    )
}

export default App