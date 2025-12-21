import logo from './logo.svg';
import './App.css';

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'
import Traineeship from './components/Traineeship';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Traineeship />
      
      <div style={{ 
        width: '100%', 
        backgroundColor: '#f5f5f0'
      }}>
        <img 
          src="/assets/images/lower.png" 
          alt="Lower section" 
          style={{ 
            width: '100%', 
            height: 'auto',
            display: 'block'
          }} 
        />
      </div>
      
      <Contact />
    </div>
  )
}

export default App