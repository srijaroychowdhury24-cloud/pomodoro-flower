import React, { useState, useEffect, useRef } from 'react';

const PomodorFlower = () => {
  const [screen, setScreen] = useState('welcome'); // welcome, tracker
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [hoursComplete, setHoursComplete] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 1 hour per petal
  const [sessionCount, setSessionCount] = useState(0);
  const timerRef = useRef(null);

  // Load saved progress from localStorage
  useEffect(() => {
    const saved = window.localStorage ? localStorage.getItem('pomodoro-progress') : null;
    if (saved) {
      const { hours, user, genderVal } = JSON.parse(saved);
      setHoursComplete(hours);
      setUsername(user);
      setGender(genderVal);
    }
  }, []);

  // Save progress
  useEffect(() => {
    if (window.localStorage && username) {
      localStorage.setItem('pomodoro-progress', JSON.stringify({
        hours: hoursComplete,
        user: username,
        genderVal: gender
      }));
    }
  }, [hoursComplete, username, gender]);

  // Timer logic
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      setIsRunning(false);
      setHoursComplete(prev => prev + 1);
      setTimeRemaining(3600); // 1 hour
      setSessionCount(prev => prev + 1);
    }
    return () => clearTimeout(timerRef.current);
  }, [isRunning, timeRemaining]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (username.trim() && gender) {
      setScreen('tracker');
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetProgress = () => {
    setHoursComplete(0); // Clear all petals
    setSessionCount(0);
    setTimeRemaining(3600); // Reset to 1 hour
    setIsRunning(false);
    if (window.localStorage) localStorage.removeItem('pomodoro-progress');
  };

  // Petal positions (SVG coordinates for a 5-petal flower)
  const petals = [
    { angle: 0, offset: 60 },     // top
    { angle: 72, offset: 60 },    // top-right
    { angle: 144, offset: 60 },   // bottom-right
    { angle: 216, offset: 60 },   // bottom-left
    { angle: 288, offset: 60 }    // top-left
  ];

  const renderPetal = (index, isPresent) => {
    const petal = petals[index];
    const angle = (petal.angle * Math.PI) / 180;
    const x = 200 + Math.cos(angle) * petal.offset;
    const y = 200 + Math.sin(angle) * petal.offset;

    // Only render if petal is earned
    if (!isPresent) {
      return null;
    }

    return (
      <g key={`petal-${index}`}>
        <ellipse
          cx={x}
          cy={y}
          rx="28"
          ry="42"
          fill={isPresent ? '#dcc5e0' : 'rgba(220, 197, 224, 0.2)'}
          stroke={isPresent ? '#d9b8d6' : 'rgba(217, 184, 214, 0.3)'}
          strokeWidth="2"
          opacity={isPresent ? 1 : 0.4}
          style={{
            transform: `rotate(${petal.angle}deg)`,
            transformOrigin: `${x}px ${y}px`,
            transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
            filter: isPresent ? 'drop-shadow(0 4px 12px rgba(217, 184, 214, 0.25))' : 'none'
          }}
        />
      </g>
    );
  };

  if (screen === 'welcome') {
    return (
      <div className="welcome-container">
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #ffffff;
            min-height: 100vh;
          }

          .welcome-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: #ffffff;
          }

          .welcome-card {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 245, 252, 0.95) 100%);
            border: 1px solid rgba(200, 180, 220, 0.2);
            border-radius: 24px;
            padding: 60px 50px;
            max-width: 500px;
            width: 100%;
            box-shadow: 0 8px 32px rgba(200, 180, 220, 0.15);
            animation: slideUp 0.6s ease-out;
            backdrop-filter: blur(10px);
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .welcome-header {
            text-align: center;
            margin-bottom: 50px;
          }

          .flower-icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, rgba(230, 210, 240, 0.5) 0%, rgba(240, 230, 250, 0.5) 100%);
            border: 1px solid rgba(200, 180, 220, 0.2);
            border-radius: 20px;
            backdrop-filter: blur(10px);
          }

          .welcome-title {
            font-size: 36px;
            font-weight: 700;
            color: #9b8aad;
            margin-bottom: 12px;
            letter-spacing: -0.5px;
          }

          .welcome-subtitle {
            font-size: 14px;
            color: #a89bb3;
            line-height: 1.6;
          }

          .input-group {
            margin-bottom: 28px;
          }

          .input-label {
            display: block;
            font-size: 13px;
            font-weight: 600;
            color: #a89bb3;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .input-field {
            width: 100%;
            padding: 14px 16px;
            border: 1px solid rgba(200, 180, 220, 0.2);
            border-radius: 12px;
            font-size: 16px;
            font-family: 'Sora', sans-serif;
            transition: border-color 0.3s ease, background-color 0.3s ease;
            background: rgba(255, 255, 255, 0.6);
            color: #5a5a5a;
            backdrop-filter: blur(10px);
          }

          .input-field::placeholder {
            color: rgba(168, 155, 179, 0.5);
          }

          .input-field:focus {
            outline: none;
            border-color: rgba(200, 180, 220, 0.4);
            background: rgba(255, 255, 255, 0.9);
          }

          .gender-group {
            display: flex;
            gap: 12px;
          }

          .gender-option {
            flex: 1;
            position: relative;
          }

          .gender-option input {
            display: none;
          }

          .gender-label {
            display: block;
            padding: 14px;
            border: 1px solid rgba(200, 180, 220, 0.2);
            border-radius: 12px;
            text-align: center;
            font-size: 14px;
            font-weight: 600;
            color: #a89bb3;
            cursor: pointer;
            transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(10px);
          }

          .gender-option input:checked + .gender-label {
            border-color: rgba(200, 180, 220, 0.4);
            background: linear-gradient(135deg, rgba(230, 210, 240, 0.6) 0%, rgba(240, 230, 250, 0.6) 100%);
            color: #9b8aad;
            backdrop-filter: blur(10px);
          }

          .start-button {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #d9b8d6 0%, #cfa4cc 100%);
            color: white;
            border: none;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            letter-spacing: 0.5px;
            margin-top: 12px;
            box-shadow: 0 8px 24px rgba(217, 180, 214, 0.25);
          }

          .start-button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 12px 32px rgba(217, 180, 214, 0.35);
          }

          .start-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        `}</style>

        <div className="welcome-card">
          <div className="welcome-header">
            <div className="flower-icon">🌸</div>
            <h1 className="welcome-title">Bloom Study</h1>
            <p className="welcome-subtitle">
              Watch your focus bloom into a beautiful flower. Study for 5 hours, complete your bloom.
            </p>
          </div>

          <div className="input-group">
            <label className="input-label">Your Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="What should we call you?"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Gender</label>
            <div className="gender-group">
              <div className="gender-option">
                <input
                  type="radio"
                  id="male"
                  name="gender"
                  value="Male"
                  checked={gender === 'Male'}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label htmlFor="male" className="gender-label">He/Him</label>
              </div>
              <div className="gender-option">
                <input
                  type="radio"
                  id="female"
                  name="gender"
                  value="Female"
                  checked={gender === 'Female'}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label htmlFor="female" className="gender-label">She/Her</label>
              </div>
              <div className="gender-option">
                <input
                  type="radio"
                  id="other"
                  name="gender"
                  value="Other"
                  checked={gender === 'Other'}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label htmlFor="other" className="gender-label">They/Them</label>
              </div>
            </div>
          </div>

          <button
            className="start-button"
            onClick={handleStart}
            disabled={!username.trim() || !gender}
          >
            Start Growing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tracker-container">
      <style>{`
        .tracker-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          padding: 40px 20px;
          font-family: 'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .tracker-content {
          max-width: 600px;
          width: 100%;
        }

        .user-header {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .user-greeting {
          font-size: 18px;
          color: #a89bb3;
          margin-bottom: 8px;
          letter-spacing: 0.5px;
        }

        .user-name {
          font-size: 32px;
          font-weight: 700;
          color: #9b8aad;
          letter-spacing: -0.5px;
        }

        .flower-container {
          display: flex;
          justify-content: center;
          margin-bottom: 60px;
          animation: scaleIn 0.8s ease-out;
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        svg {
          max-width: 100%;
          height: auto;
        }

        .timer-section {
          text-align: center;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 245, 252, 0.95) 100%);
          padding: 50px 40px;
          border-radius: 24px;
          border: 1px solid rgba(200, 180, 220, 0.2);
          box-shadow: 0 8px 32px rgba(200, 180, 220, 0.1);
          margin-bottom: 30px;
          backdrop-filter: blur(10px);
        }

        .timer-label {
          font-size: 13px;
          color: #a89bb3;
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }

        .timer-display {
          font-size: 72px;
          font-weight: 700;
          color: #d9b8d6;
          font-family: 'Courier Prime', monospace;
          letter-spacing: -2px;
          margin-bottom: 30px;
          line-height: 1;
        }

        .timer-controls {
          display: flex;
          gap: 14px;
          justify-content: center;
          margin-bottom: 20px;
        }

        .btn {
          padding: 14px 32px;
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          font-family: 'Sora', sans-serif;
        }

        .btn-primary {
          background: linear-gradient(135deg, #d9b8d6 0%, #cfa4cc 100%);
          color: white;
          flex: 1;
          box-shadow: 0 8px 24px rgba(217, 180, 214, 0.25);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(217, 180, 214, 0.35);
        }

        .btn-primary:active {
          transform: translateY(0);
        }

        .btn-secondary {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(248, 245, 252, 0.6) 100%);
          color: #a89bb3;
          flex: 1;
          border: 1px solid rgba(200, 180, 220, 0.2);
          backdrop-filter: blur(10px);
        }

        .btn-secondary:hover {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 245, 252, 0.8) 100%);
          border-color: rgba(200, 180, 220, 0.3);
        }

        .progress-text {
          font-size: 14px;
          color: #a89bb3;
          margin-top: 20px;
        }

        .hours-display {
          font-size: 16px;
          font-weight: 700;
          color: #d9b8d6;
        }

        .petal-count {
          margin-top: 24px;
          font-size: 13px;
          color: #a89bb3;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }

        .celebration-section {
          text-align: center;
        }

        .celebration-title {
          font-size: 32px;
          font-weight: 700;
          color: #d9b8d6;
          margin-bottom: 16px;
        }

        .celebration-message {
          font-size: 16px;
          color: #a89bb3;
          line-height: 1.8;
          margin-bottom: 24px;
        }

        .reset-button {
          background: linear-gradient(135deg, #d9b8d6 0%, #cfa4cc 100%);
          color: white;
          padding: 14px 32px;
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(217, 180, 214, 0.25);
        }

        .reset-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(217, 180, 214, 0.35);
        }
      `}</style>

      <div className="tracker-content">
        <div className="user-header">
          <p className="user-greeting">Welcome back,</p>
          <h1 className="user-name">{username}</h1>
        </div>

        <div className="flower-container">
          <svg width="400" height="400" viewBox="0 0 400 400">
            {/* Stem */}
            <line
              x1="200"
              y1="200"
              x2="200"
              y2="380"
              stroke="#a8d5ba"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Center circle */}
            <circle cx="200" cy="200" r="16" fill="#d9b8d6" stroke="#cfa4cc" strokeWidth="2" />

            {/* Petals */}
            {petals.map((_, index) => renderPetal(index, index < hoursComplete))}
          </svg>
        </div>

        {hoursComplete < 5 ? (
          <div className="timer-section">
            <p className="timer-label">Study Time</p>
            <div className="timer-display">{formatTime(timeRemaining)}</div>

            <div className="timer-controls">
              <button
                className="btn btn-primary"
                onClick={toggleTimer}
              >
                {isRunning ? '⏸ Pause' : '▶ Start'}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIsRunning(false);
                  setTimeRemaining(3600);
                  setHoursComplete(0); // Clear all petals
                }}
              >
                ↻ Reset
              </button>
            </div>

            <div className="progress-text">
              <span className="hours-display">{hoursComplete}</span> out of 5 petals grown
            </div>
            <div className="petal-count">
              {hoursComplete === 0 && "Start studying to grow your first petal"}
              {hoursComplete === 1 && "Great start! 4 more petals to go"}
              {hoursComplete === 2 && "Halfway there! 3 more petals"}
              {hoursComplete === 3 && "You're crushing it! 2 petals left"}
              {hoursComplete === 4 && "Almost there! One final petal"}
            </div>
          </div>
        ) : (
          <div className="timer-section celebration-section">
            <p className="timer-label">✨ Bloom Complete ✨</p>
            <div className="celebration-title">You Did It!</div>
            <p className="celebration-message">
              {username}, you've shown incredible focus and dedication. 5 hours of deep, uninterrupted work is no joke! Your flower is fully bloomed, and so are your study gains. You're the definition of consistency and discipline. Keep this momentum going - you're unstoppable! 🌸✨
            </p>
            <button className="reset-button" onClick={resetProgress}>
              Start a New Bloom
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PomodorFlower;
