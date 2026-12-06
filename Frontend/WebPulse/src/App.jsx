import { Routes, Route } from 'react-router-dom'
import Dashboard from '../Components/Dashboard/Dashboard'
import MonitorDetails from '../Layouts/MonitorDetails'
function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/monitors/:id" element={<MonitorDetails />} />
        </Routes>
    )
}

export default App