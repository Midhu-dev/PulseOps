import Sidebar from '../components/Sidebar/Sidebar'
import './MainLayout.css'

function MainLayout() {
    return (
        <div className="MainLayout">
            <Sidebar />

            <div className="MainContent">
                <h1>Welcome to PulseOps</h1>
            </div>
        </div>
    )
}

export default MainLayout;