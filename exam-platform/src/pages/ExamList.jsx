import { useParams, Link } from 'react-router-dom';
import { exams } from '../data/questions';

function ExamList() {
  const { category } = useParams();
  const examList = exams[category] || [];

  const getCategoryName = (catId) => {
    const names = {
      ssc: 'SSC পরীক্ষা',
      hsc: 'HSC পরীক্ষা',
      admission: 'ভর্তি পরীক্ষা',
      job: 'চাকরির পরীক্ষা'
    };
    return names[catId] || 'পরীক্ষা';
  };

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

      {/* Exam List */}
      <section className="exam-list">
        <h2>{getCategoryName(category)} - সকল পরীক্ষা</h2>
        
        {examList.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
            এই ক্যাটাগরিতে কোনো পরীক্ষা নেই।
          </p>
        ) : (
          examList.map((exam) => (
            <div key={exam.id} className="exam-item">
              <div className="exam-info">
                <h4>{exam.title}</h4>
                <p>
                  বিষয়: {exam.subject} | 
                  প্রশ্ন: {exam.questions}টি | 
                  সময়: {exam.time} মিনিট | 
                  কঠিনতা: <span style={{ 
                    color: exam.difficulty === 'সহজ' ? '#4caf50' : 
                           exam.difficulty === 'মাঝারি' ? '#ff9800' : '#f44336',
                    fontWeight: 'bold'
                  }}>{exam.difficulty}</span>
                </p>
              </div>
              <Link to={`/quiz/${exam.id}`}>
                <button className="start-btn">পরীক্ষা শুরু করুন</button>
              </Link>
            </div>
          ))
        )}

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/">
            <button className="nav-btn">← হোমে ফিরে যান</button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 ExamPlatform. সর্বস্বত্ব সংরক্ষিত | বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি</p>
      </footer>
    </div>
  );
}

export default ExamList;
