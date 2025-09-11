import './ThemeToggle.css';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button 
      className="theme-toggle interactive"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      <div className={`toggle-container ${theme}`}>
        <div className="toggle-slider">
          {theme === 'dark' ? 'Dark' : 'Light'}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;