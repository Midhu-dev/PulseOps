import Sidebar from '../Components/Sidebar/Sidebar'
import './MainLayout.css'
import Dashboard from '../Components/Dashboard/Dashboard.jsx'
 
function MainLayout() {
    return (
        <div className="MainLayout">
            <Sidebar />
            <Dashboard />
        </div>
    )
}

export default MainLayout;