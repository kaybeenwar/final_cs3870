import { useState } from 'react'
import './App.css'
import Home from './Home'
import Creator from './Creator'

function App() {
  const [currentView, setCurrentView] = useState('home');

  // Listen for navigation events
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('creator-link')) {
      e.preventDefault();
      setCurrentView('creator');
    }
  });

  return (
    <div className="App">
      {currentView === 'home' ? (
        <Home onNavigate={setCurrentView} />
      ) : (
        <>
          <Creator />
          <button 
            className="back-button" 
            onClick={() => setCurrentView('home')}
          >
            ← Back to Home
          </button>
        </>
      )}
    </div>
  )
}

export default App
