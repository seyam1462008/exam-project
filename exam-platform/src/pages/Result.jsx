import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function Result() {
  const { examId } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const savedResult = localStorage.getItem('examResult');
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);

  if (!result) {
    return (
      <div className="container">
        <header className="header">
          <div className="header-content">
            <Link to="/" className="logo">📝 ExamPlatform</Link>
          </div>
        </header>
        <div className="result-container">
          <p style={{ color: '#666' }}>ফলাফল পাওয়া যায়নি। দয়া করে পরীক্ষা দিন।</p>
          <Link to="/">
            <button className="retry-btn" style={{ marginTop: '20px' }}>হোমে যান</button>
          </Link>
        </div>
      </div>
    );
  }

  const percentage = (result.score / result.total) * 100;
  
  const getMessage = () => {
    if (percentage >= 80) return { text: 'অসাধারণ!', icon: '🏆', color: '#4caf50' };
    if (percentage >= 60) return { text: 'ভালো করেছে!', icon: '👏', color: '#2196f3' };
    if (percentage >= 40) return { text: 'আরও অনুশীলন করুন', icon: '📚', color: '#ff9800' };
    return { text: 'আরও পরিশ্রম প্রয়োজন', icon: '💪', color: '#f44336' };
  };

  const message = getMessage();

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">📝 ExamPlatform</Link>
          <nav>
            <ul className="nav-links">
              <li><Link to="/">হোম</Link></li>
              <li><Link to="/exams/ssc">SSC</Link></li>
              <li><Link to="/exams/hsc">HSC</Link></li>
              <li><Link to="/exams/admission">ভর্তি</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Result Container */}
      <div className="result-container">
        <div className="result-icon">{message.icon}</div>
        
        <h2 style={{ color: '#333', marginBottom: '10px' }}>{message.text}</h2>
        
        <div className="score" style={{ color: message.color }}>
          {result.score}/{result.total}
        </div>
        
        <p style={{ fontSize: '18px', color: '#666' }}>
          ({percentage.toFixed(1)}% সঠিক)
        </p>

        {/* Stats */}
        <div className="stats">
          <div className="stat-item">
            <div className="stat-value" style={{ color: '#4caf50' }}>{result.score}</div>
            <div className="stat-label">সঠিক উত্তর</div>
          </div>
          <div className="stat-item">
            <div className="stat-value" style={{ color: '#f44336' }}>{result.total - result.score}</div>
            <div className="stat-label">ভুল উত্তর</div>
          </div>
          <div className="stat-item">
            <div className="stat-value" style={{ color: '#2196f3' }}>{percentage.toFixed(0)}%</div>
            <div className="stat-label">শতকরা</div>
          </div>
        </div>

        {/* Answer Review */}
        <div style={{ 
          textAlign: 'left', 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f8f9fa', 
          borderRadius: '10px' 
        }}>
          <h3 style={{ color: '#333', marginBottom: '15px' }}>উত্তরপত্র বিশ্লেষণ:</h3>
          {result.questions.map((q, index) => {
            const userAnswer = result.answers[index];
            const isCorrect = userAnswer === q.correct;
            
            return (
              <div key={index} style={{ 
                padding: '15px', 
                marginBottom: '10px', 
                background: 'white',
                borderRadius: '8px',
                borderLeft: `4px solid ${isCorrect ? '#4caf50' : '#f44336'}`
              }}>
                <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                  প্রশ্ন {index + 1}: {q.question}
                </p>
                <div style={{ fontSize: '14px' }}>
                  <p style={{ color: isCorrect ? '#4caf50' : '#f44336' }}>
                    <strong>আপনার উত্তর:</strong> {userAnswer !== undefined ? q.options[userAnswer] : 'উত্তর দেওয়া হয়নি'}
                  </p>
                  {!isCorrect && (
                    <p style={{ color: '#4caf50', marginTop: '5px' }}>
                      <strong>সঠিক উত্তর:</strong> {q.options[q.correct]}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '30px', flexWrap: 'wrap' }}>
          <Link to={`/quiz/${examId}`}>
            <button className="retry-btn">🔄 আবার চেষ্টা করুন</button>
          </Link>
          <Link to="/">
            <button className="nav-btn" style={{ background: '#607d8b' }}>🏠 হোমে যান</button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 ExamPlatform. সর্বস্বত্ব সংরক্ষিত | বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি</p>
      </footer>
    </div>
  );
}

export default Result;
