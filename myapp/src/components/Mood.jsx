import React, { useState, useEffect } from 'react';
import './Mood.css';

const moodKey = (mood) => {
  if (mood === '😊') return 'happy';
  if (mood === '😐') return 'neutral';
  if (mood === '😞') return 'sad';
  return 'neutral';
};

const MoodCard = ({ mood, children }) => {
  const key = moodKey(mood);
  return <div className={`mood-card ${key}`}>{children}</div>;
};

const Mood = () => {
  const [mood, setMood] = useState('😊');
  const [comment, setComment] = useState('');
  const [result, setResult] = useState('');

  useEffect(() => {
    const classes = ['mood-happy', 'mood-neutral', 'mood-sad'];
    document.body.classList.remove(...classes);
    document.body.classList.add(`mood-${moodKey(mood)}`);
    return () => {
      document.body.classList.remove(`mood-${moodKey(mood)}`);
    };
  }, [mood]);

  const changeMood = (newMood) => {
    setMood(newMood);
    setResult('');
  };

  const handleCommentChange = (event) => {
    setComment(event.target.value);
  };

  const handleSubmit = () => {
    if (comment.trim() === '') {
      setResult('Please enter a comment!');
    } else {
      setResult(`Your mood today: ${mood} Comment: "${comment}"`);
    }
  };

  return (
    <MoodCard mood={mood}>
      <h2>Choose Your Mood</h2>

      <div className="mood-buttons">
        <button
          className="mood-btn happy"
          onClick={() => changeMood('😊')}
          aria-label="Happy mood"
        >
          😊
        </button>
        <button
          className="mood-btn neutral"
          onClick={() => changeMood('😐')}
          aria-label="Neutral mood"
        >
          😐
        </button>
        <button
          className="mood-btn sad"
          onClick={() => changeMood('😞')}
          aria-label="Sad mood"
        >
          😞
        </button>
      </div>

      <p className="current-mood">Current mood: {mood}</p>

      <div className="comment-section">
        <label className="comment-label">
          What influenced your mood?
          <input
            type="text"
            value={comment}
            onChange={handleCommentChange}
            placeholder="Enter your comment..."
            className="comment-input"
          />
        </label>
      </div>

      <button
        className="submit-btn"
        onClick={handleSubmit}
      >
        Sent
      </button>

      {result && <p className="result-message">{result}</p>}
    </MoodCard>
  );
};

export default Mood;