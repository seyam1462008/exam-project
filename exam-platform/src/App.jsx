import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ExamList from './pages/ExamList';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exams/:category" element={<ExamList />} />
        <Route path="/quiz/:examId" element={<Quiz />} />
        <Route path="/result/:examId" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;
