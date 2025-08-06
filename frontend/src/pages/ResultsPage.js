// frontend/src/pages/ResultsPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ResultsPage = () => {
    const [results, setResults] = useState({
        Option1: 0,
        Option2: 0,
        Option3: 0
    });

    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get('http://localhost:5000/api/vote/results', {
            headers: { Authorization: token }
        }).then(res => {
            setResults(res.data);
        }).catch(err => {
            alert('Error fetching results. Please login again.');
            localStorage.removeItem('token');
            window.location.href = '/login';
        });
    }, [token]);

    return (
        <div>
           
            <h2>Voting Results</h2>
            <ul>
                <li>Option 1: {results.Option1} votes</li>
                <li>Option 2: {results.Option2} votes</li>
                <li>Option 3: {results.Option3} votes</li>
            </ul>

            <button onClick={() => {
                localStorage.removeItem('token');
                window.location.href = '/login';
            }}>Logout</button>

        </div>
    );
};

export default ResultsPage;
