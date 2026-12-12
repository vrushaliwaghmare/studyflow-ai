import { ArrowRight, BookOpen, CalendarDays, Check, Clock3, Sparkles, Target } from 'lucide-react';
import './home.css';

const features = [
  { icon: CalendarDays, title: 'Plan your week', description: 'Schedule study sessions by subject, duration and priority.' },
  { icon: Clock3, title: 'Make time to focus', description: 'Start a 25-minute focus timer and give one task your full attention.' },
  { icon: Target, title: 'See your progress', description: 'Track completed sessions and see how close you are to your weekly goal.' },
];

export function HomePage({ signedIn }: { signedIn: boolean }) {
  const startLink = signedIn ? '/dashboard' : '/register';
  const startLabel = signedIn ? 'Open dashboard' : 'Create a free account';

  return (
    <div className="home">
      <header className="home-header home-container">
        <a className="home-brand" href="/">
          <span className="brand-mark"><BookOpen size={19} aria-hidden="true" /></span>
          StudyFlow AI
        </a>
        <nav aria-label="Main navigation">
          <a className="home-nav-link" href="#features">Features</a>
          <a className="home-nav-link" href={signedIn ? '/dashboard' : '/login'}>
            {signedIn ? 'Dashboard' : 'Sign in'}
          </a>
        </nav>
      </header>

      <main>
        <section className="home-hero home-container">
          <div className="home-intro">
            <h1>Make room<br />for <em>better study.</em></h1>
            <p>Organize your subjects, plan focused sessions, and build a study routine you can keep up with.</p>
            <a className="home-cta" href={startLink}>{startLabel}<ArrowRight size={18} aria-hidden="true" /></a>
          </div>

          <div className="home-preview" aria-label="Example study plan">
            <div className="home-preview-panel">
              <header>
                <div>
                  <p>Example study plan</p>
                  <h2>Today’s plan</h2>
                </div>
                <CalendarDays size={22} aria-hidden="true" />
              </header>
              <ul>
                <li><span className="home-preview-check"><Check size={16} /></span><div><strong>Review lecture notes</strong><span>Psychology · 25 min</span></div><time>09:00</time></li>
                <li><span className="home-preview-dot" /><div><strong>Practice problem sets</strong><span>Calculus · 45 min</span></div><time>11:30</time></li>
                <li><span className="home-preview-dot green" /><div><strong>Read chapter four</strong><span>Biology · 30 min</span></div><time>15:00</time></li>
              </ul>
              <div className="home-preview-goal">
                <div><span>Weekly goal</span><strong>4.5 / 6 hrs</strong></div>
                <progress aria-label="Example weekly goal progress" value={4.5} max={6} />
              </div>
            </div>
          </div>
        </section>

        <section className="home-features home-container" id="features" aria-labelledby="features-title">
          <h2 id="features-title">Everything you need to study with a plan</h2>
          <div className="home-feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <Icon size={23} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="home-planner"><Sparkles size={19} aria-hidden="true" /> Get a suggested plan based on your topics, priorities and available time.</p>
        </section>
      </main>
      <footer className="home-footer home-container">StudyFlow AI</footer>
    </div>
  );
}
