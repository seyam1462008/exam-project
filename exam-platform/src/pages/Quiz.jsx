import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { sscQuestions, hscQuestions, admissionQuestions } from '../data/questions';

function Quiz() {
  const { examId } = useParams();
  const navigate = useNavigate();
  
  // Get questions based on exam category
  const getQuestionsForExam = () => {
    if (examId.includes('ssc')) return sscQuestions;
    if (examId.includes('hsc')) return hscQuestions;
    if (examId.includes('du') || examId.includes('cu') || examId.includes('ju')) return admissionQuestions;
    return sscQuestions; // default
  };

  const allQuestions = getQuestionsForExam();
  const [questions] = useState(allQuestions.slice(0, 10)); // Take first 10 questions
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [showExplanation, setShowExplanation] = useState(false);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (optionIndex) => {
    setSelectedAnswer(optionIndex);
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1] || null);
      setShowExplanation(false);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] || null);
      setShowExplanation(false);
    }
  };

  const handleSubmit = () => {
    // Navigate to result page with answers
    const score = Object.keys(answers).reduce((acc, qIndex) => {
      if (answers[qIndex] === questions[qIndex].correct) {
        return acc + 1;
      }
      return acc;
    }, 0);

    localStorage.setItem('examResult', JSON.stringify({
      examId,
      score,
      total: questions.length,
      answers,
      questions
    }));

    navigate(`/result/${examId}`);
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">📝 ExamPlatform</Link>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span className="timer">⏱️ {formatTime(timeLeft)}</span>
            <Link to="/">
              <button className="nav-btn" style={{ padding: '8px 15px', fontSize: '14px' }}>প্রস্থান</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Quiz Container */}
      <div className="quiz-container">
        {/* Progress Bar */}
        <div style={{ 
          width: '100%', 
          height: '8px', 
          background: '#e0e0e0', 
          borderRadius: '4px',
          marginBottom: '20px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            transition: 'width 0.3s'
          }} />
        </div>

        {/* Quiz Header */}
        <div className="quiz-header">
          <span className="question-number">
            প্রশ্ন {currentQuestion + 1} / {questions.length}
          </span>
          <span style={{ color: '#666' }}>{question.subject}</span>
        </div>

        {/* Question */}
        <div className="question-text">
          {question.question}
        </div>

        {/* Options */}
        <div className="options">
          {question.options.map((option, index) => {
            let optionClass = 'option';
            
            if (selectedAnswer === index) {
              optionClass += ' selected';
            }
            
            if (showExplanation) {
              if (index === question.correct) {
                optionClass = 'option correct';
              } else if (index === selectedAnswer && index !== question.correct) {
                optionClass = 'option incorrect';
              }
            }

            return (
              <div
                key={index}
                className={optionClass}
                onClick={() => !showExplanation && handleOptionSelect(index)}
              >
                {String.fromCharCode(65 + index)}. {option}
              </div>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div style={{ 
            marginTop: '20px', 
            padding: '15px', 
            background: '#e8f5e9', 
            borderRadius: '10px',
            border: '2px solid #4caf50'
          }}>
            <strong style={{ color: '#4caf50' }}>✓ সঠিক উত্তর:</strong>
            <p style={{ marginTop: '5px' }}>
              {question.options[question.correct]}
            </p>
          </div>
        )}

        {/* Quiz Footer */}
        <div className="quiz-footer">
          <button 
            className="nav-btn" 
            onClick={handlePrev}
            disabled={currentQuestion === 0}
          >
            ← পূর্ববর্তী
          </button>

          {!showExplanation ? (
            <button 
              className="nav-btn" 
              onClick={() => {
                setShowExplanation(true);
                if (currentQuestion < questions.length - 1) {
                  setTimeout(handleNext, 1500);
                }
              }}
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1 ? 'জমা দিন' : 'পরবর্তী →'}
            </button>
          ) : (
            <button 
              className="nav-btn" 
              onClick={handleNext}
              disabled={currentQuestion === questions.length - 1}
            >
              পরবর্তী →
            </button>
          )}

          {currentQuestion === questions.length - 1 && (
            <button 
              className="nav-btn submit-btn" 
              onClick={handleSubmit}
            >
              ✓ পরীক্ষা জমা দিন
            </button>
          )}
        </div>

        {/* Question Navigator */}
        <div style={{ 
          marginTop: '30px', 
          paddingTop: '20px', 
          borderTop: '1px solid #eee' 
        }}>
          <h4 style={{ color: '#333', marginBottom: '15px' }}>প্রশ্ন সমূহ:</h4>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentQuestion(index);
                  setSelectedAnswer(answers[index] || null);
                  setShowExplanation(false);
                }}
                style={{
                  width: '40px',
                  height: '40px',
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  background: index === currentQuestion 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : answers[index] !== undefined
                      ? '#4caf50'
                      : '#e0e0e0',
                  color: index === currentQuestion ? 'white' : 
                         answers[index] !== undefined ? 'white' : '#333'
                }}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 ExamPlatform. সর্বস্বত্ব সংরক্ষিত</p>
      </footer>
    </div>
  );
}

export default Quiz;
