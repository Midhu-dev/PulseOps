import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function MonitorDetails() {

    const { id } = useParams();

    const [history, setHistory] = useState([]);

    useEffect(() => {

        const fetchHistory = async () => {
            const response = await fetch(
                `http://localhost:8080/api/monitors/${id}/history`
            );

            const data = await response.json();
            setHistory(data);
        };

        fetchHistory();

    }, [id]);

    return (
        <div>
            <h1>Website Details</h1>
            <p>Monitor ID: {id}</p>

            <h2>Monitoring History</h2>

            {history.map((item, index) => (
                <div key={index}>
                    <p>Website: {item. name}</p>
                    <p>Result: {item.result}</p>
                    <p>Response Time: {item.responsetime} ms</p>
                    <p>Status Code: {item.statuscode}</p>
                    <p>Timestamp: {item.timestamp}</p>
                </div>
            ))}
        </div>
    );
}

export default MonitorDetails;