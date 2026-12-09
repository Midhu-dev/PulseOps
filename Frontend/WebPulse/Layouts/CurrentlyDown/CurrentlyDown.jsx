import { useEffect, useState } from 'react'

function CurrentlyDown() {
    const [currentlyDown, setCurrentlyDown] = useState([])
    const [expandedUrl, setExpandedUrl] = useState(null)
    useEffect(() => {
        fetch('http://localhost:8080/api/monitors/currently-down')
            .then(response => response.json())
            .then(data => setCurrentlyDown(data))
            .catch(error => console.error(error))
    }, [])

    return (
        <div>
            <h1>Currently Down Websites</h1>
            <h2>{currentlyDown.length} Websites Down</h2>
            {currentlyDown.map(item => (
    <div key={item.url}>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

            <h3>{item.name}</h3>

            <button
                onClick={() => {
                    setExpandedUrl(
                        expandedUrl === item.url ? null : item.url
                    )
                }}
            >
                {expandedUrl === item.url ? "▲" : "▼"}
            </button>

        </div>

        <p>{item.url}</p>
        <p>Status: {item.result}</p>
        {expandedUrl === item.url && (
    <div>
        <p>HTTP Status: {item.statuscode}</p>
        <p>Response Time: {item.responsetime} ms</p>
        <p>
            Last Checked: {
                new Date(item.timestamp).toLocaleString("en-CA", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }).replace(",", "")
            }
        </p>
    </div>
)}

    </div>
))}
        </div>
    )
}

export default CurrentlyDown