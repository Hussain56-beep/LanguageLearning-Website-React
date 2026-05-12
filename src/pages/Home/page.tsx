import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Master a New Language Today</h1>
          <p>
            Join thousands of learners achieving fluency with our interactive online platform.
            Learn at your own pace, anytime, anywhere.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="lg-button" onClick={() => navigate('/signup')}>Get Started</button>
            <button className="lg-button border-button" onClick={() => navigate('/services')}>View Courses</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/hero.png" alt="Language Learning" />
        </div>
      </section>

      <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Why Choose LinguaConnect?</h2>
      <div className="card-container">
        <div className="card">
          <h3>🎯 Interactive Lessons</h3>
          <p>Engage with native speakers and practice real-life conversations through structured exercises.</p>
          <a href="#" className="link-button" onClick={() => navigate('/services')}>Learn More →</a>
        </div>
        <div className="card">
          <h3>📊 Progress Tracking</h3>
          <p>Monitor your daily goals, streaks, and milestones. Celebrate every achievement along the way.</p>
          <a href="#" className="link-button" onClick={() => navigate('/dashboard')}>Learn More →</a>
        </div>
        <div className="card">
          <h3>🌍 Global Community</h3>
          <p>Connect with millions of learners worldwide and exchange cultural knowledge and language tips.</p>
          <a href="#" className="link-button" onClick={() => navigate('/signup')}>Learn More →</a>
        </div>
        <div className="card">
          <h3>🏆 Certified Courses</h3>
          <p>Earn certificates recognized by top institutions and boost your career with language skills.</p>
          <a href="#" className="link-button" onClick={() => navigate('/services')}>Learn More →</a>
        </div>
        <div className="card">
          <h3>🤖 AI-Powered Tutor</h3>
          <p>Get personalized feedback and tailored lessons from our smart AI language tutor available 24/7.</p>
          <a href="#" className="link-button" onClick={() => navigate('/services')}>Learn More →</a>
        </div>
        <div className="card">
          <h3>📱 Learn Anywhere</h3>
          <p>Access your lessons from any device — desktop, tablet, or mobile — and never miss a session.</p>
          <a href="#" className="link-button" onClick={() => navigate('/signup')}>Learn More →</a>
        </div>
      </div>

      <section style={{ textAlign: 'center', padding: '40px 0' }}>
        <h2>Start Your Language Journey Today</h2>
        <p>Over 50,000 learners trust LinguaConnect. Join them and unlock the world.</p>
        <button className="lg-button" onClick={() => navigate('/signup')}>Create Free Account</button>
      </section>
    </div>
  );
};

export default Home;
