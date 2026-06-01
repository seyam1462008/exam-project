import { Link } from 'react-router-dom';
import { examCategories } from '../data/questions';

function Home() {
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

      {/* Hero Section */}
      <section className="hero">
        <h1>স্বাগতম ExamPlatform-এ</h1>
        <p>বাংলাদেশের সেরা MCQ প্র্যাকটিস প্ল্যাটফর্ম - SSC, HSC এবং বিশ্ববিদ্যালয় ভর্তি পরীক্ষার প্রস্তুতির জন্য</p>
      </section>

      {/* Categories */}
      <section className="categories">
        {examCategories.map((category) => (
          <Link to={`/exams/${category.id}`} key={category.id} style={{ textDecoration: 'none' }}>
            <div className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <p style={{ marginTop: '10px', color: '#667eea', fontWeight: 'bold' }}>
                {category.totalExams}টি পরীক্ষা available
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* Features */}
      <section className="exam-list">
        <h2>কেন ExamPlatform ব্যবহার করবেন?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>⏱️</div>
            <h4 style={{ color: '#333' }}>টাইমড পরীক্ষা</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>বাস্তব পরীক্ষার অভিজ্ঞতা পেতে টাইমার সহ অনুশীলন</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>📊</div>
            <h4 style={{ color: '#333' }}>তাৎক্ষণিক ফলাফল</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>পরীক্ষা শেষে সাথে সাথে ফলাফল দেখুন</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>📚</div>
            <h4 style={{ color: '#333' }}>বিস্তৃত প্রশ্ন ব্যাংক</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>হাজার হাজার MCQ প্রশ্নের সংগ্রহ</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>🎯</div>
            <h4 style={{ color: '#333' }}>বিষয়ভিত্তিক প্রস্তুতি</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>প্রতিটি বিষয়ের জন্য আলাদা মডেল টেস্ট</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 ExamPlatform. সর্বস্বত্ব সংরক্ষিত | বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি</p>
      </footer>
    </div>
  );
}

export default Home;
