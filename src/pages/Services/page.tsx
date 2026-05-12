import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Course = {
  id: number;
  title: string;
  language: string;
  level: string;
  duration: string;
  lessons: number;
  description: string;
  emoji: string;
};

const Services = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const courses: Course[] = [
    { id: 1, title: 'Spanish for Beginners', language: 'Spanish', level: 'Beginner', duration: '8 weeks', lessons: 32, description: 'Start your Spanish journey with fundamentals, greetings, and everyday vocabulary.', emoji: '🇪🇸' },
    { id: 2, title: 'Advanced French', language: 'French', level: 'Advanced', duration: '12 weeks', lessons: 48, description: 'Master complex French grammar, literature, and business communication.', emoji: '🇫🇷' },
    { id: 3, title: 'Japanese Essentials', language: 'Japanese', level: 'Beginner', duration: '10 weeks', lessons: 40, description: 'Learn Hiragana, Katakana, and basic Kanji with real-world conversation practice.', emoji: '🇯🇵' },
    { id: 4, title: 'German Intermediate', language: 'German', level: 'Intermediate', duration: '10 weeks', lessons: 38, description: 'Build on your German foundation with complex sentences and cultural insights.', emoji: '🇩🇪' },
    { id: 5, title: 'Mandarin Basics', language: 'Mandarin', level: 'Beginner', duration: '12 weeks', lessons: 44, description: 'Discover Mandarin tones, Pinyin, and core vocabulary for daily life situations.', emoji: '🇨🇳' },
    { id: 6, title: 'Italian Conversation', language: 'Italian', level: 'Intermediate', duration: '8 weeks', lessons: 28, description: 'Perfect your Italian speaking skills through immersive conversation exercises.', emoji: '🇮🇹' },
    { id: 7, title: 'Arabic Script & Speech', language: 'Arabic', level: 'Beginner', duration: '14 weeks', lessons: 50, description: 'Learn to read, write, and speak Modern Standard Arabic from scratch.', emoji: '🇸🇦' },
    { id: 8, title: 'Portuguese Fluency', language: 'Portuguese', level: 'Advanced', duration: '10 weeks', lessons: 36, description: 'Achieve fluency in Brazilian or European Portuguese with advanced modules.', emoji: '🇧🇷' },
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filtered = filter === 'All' ? courses : courses.filter(c => c.level === filter);

  return (
    <div className="page">
      <h1>Our Language Courses</h1>
      <p>Explore our wide range of expert-designed courses for every level.</p>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {levels.map(level => (
          <button
            key={level}
            id={`filter-${level.toLowerCase()}`}
            className={filter === level ? 'sm-button' : 'sm-button border-button'}
            onClick={() => setFilter(level)}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="card-container">
        {filtered.map(course => (
          <div key={course.id} className="card">
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>{course.emoji}</div>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted-color)' }}>
              ⏱ {course.duration} &nbsp;|&nbsp; 📚 {course.lessons} lessons &nbsp;|&nbsp; 🎯 {course.level}
            </p>
            <button className="sm-button" onClick={() => navigate('/signup')}>Enroll Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
