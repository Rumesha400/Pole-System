// frontend/src/pages/VotePage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const VotePage = () => {
  const [selectedOption, setSelectedOption] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    // Check if user has already voted
    axios.get('http://localhost:5000/api/vote/status', {
      headers: { Authorization: token }
    }).then(res => {
      setHasVoted(res.data.hasVoted);
    }).catch(err => {
      alert('Session expired. Please login again.');
      localStorage.removeItem('token');
      navigate('/login');
    });
  }, [token, navigate]);

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selectedOption) return alert('Please select an option.');

    try {
      await axios.post('http://localhost:5000/api/vote', {
        option: selectedOption
      }, {
        headers: { Authorization: token }
      });

      alert('Vote submitted successfully!');
      navigate('/results');
    } catch (err) {
      alert(err.response?.data?.message || 'Voting failed');
    }
  };

  if (hasVoted) {
    return (
      <div>
        <h2>You have already voted.</h2>
        <button onClick={() => navigate('/results')}>View Results</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Vote for your choice:</h2>
      <form onSubmit={handleVote}>
        <label>
          <input type="radio" value="Option1"
            checked={selectedOption === 'Option1'}
            onChange={(e) => setSelectedOption(e.target.value)} />
          Option 1
        </label><br />

        <label>
          <input type="radio" value="Option2"
            checked={selectedOption === 'Option2'}
            onChange={(e) => setSelectedOption(e.target.value)} />
          Option 2
        </label><br />

        <label>
          <input type="radio" value="Option3"
            checked={selectedOption === 'Option3'}
            onChange={(e) => setSelectedOption(e.target.value)} />
          Option 3
        </label><br /><br />

        <button type="submit">Submit Vote</button>
      </form>
    </div>
  );
};

export default VotePage;
