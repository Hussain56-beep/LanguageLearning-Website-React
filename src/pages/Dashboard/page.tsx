import { useState } from 'react';

type Course = {
  id: number;
  language: string;
  level: string;
  progress: number;
  nextLesson: string;
  streak: number;
};

const Dashboard = () => {
  const [courses] = useState<Course[]>([
    { id: 1, language: 'Spanish', level: 'Intermediate', progress: 68, nextLesson: 'Past Tense Verbs', streak: 14 },
    { id: 2, language: 'French', level: 'Beginner', progress: 35, nextLesson: 'Basic Greetings', streak: 7 },
    { id: 3, language: 'Japanese', level: 'Beginner', progress: 20, nextLesson: 'Hiragana Basics', streak: 3 },
  ]);

  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  const stats = [
    { label: 'Days Streak', value: '14 🔥' },
    { label: 'Lessons Done', value: '128' },
    { label: 'Words Learned', value: '1,240' },
    { label: 'Hours Practiced', value: '46' },
  ];

  return (
    <div className="page">
      <h1>My Dashboard</h1>
      <p>Welcome back! Keep up your learning streak.</p>

      <div className="card-container">
        {stats.map((stat, i) => (
          <div key={i} className="card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      <h2 style={{ alignSelf: 'flex-start', marginTop: '16px' }}>My Active Courses</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Language</th>
              <th>Level</th>
              <th>Progress</th>
              <th>Next Lesson</th>
              <th>Streak</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr
                key={course.id}
                onClick={() => setSelectedRow(course.id)}
                className={selectedRow === course.id ? 'table-row-selected' : ''}
                style={{ cursor: 'pointer' }}
              >
                <td>{course.language}</td>
                <td>{course.level}</td>
                <td>
                  <div style={{ background: 'var(--border-primary-color)', borderRadius: '999px', height: '8px', width: '100%', minWidth: '120px' }}>
                    <div style={{
                      background: 'var(--brand-primary-color)',
                      width: `${course.progress}%`,
                      height: '8px',
                      borderRadius: '999px',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <small style={{ color: 'var(--text-muted-color)' }}>{course.progress}%</small>
                </td>
                <td>{course.nextLesson}</td>
                <td>{course.streak} days 🔥</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ alignSelf: 'flex-start', marginTop: '40px' }}>Recent Activity</h2>
      <div className="card-container">
        <div className="card">
          <h3>🎓 Lesson Completed</h3>
          <p>You completed "Present Tense in Spanish" — 2 hours ago</p>
        </div>
        <div className="card">
          <h3>🏅 Badge Earned</h3>
          <p>You earned the "7-Day Streak" badge — yesterday</p>
        </div>
        <div className="card">
          <h3>💬 Speaking Practice</h3>
          <p>You completed a 10-min speaking session in French — 3 days ago</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
