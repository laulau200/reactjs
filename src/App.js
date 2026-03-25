// src/App.js
/* import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My React App!</h1>
        <p>This is a simple React project using JSX.</p>
        <button onClick={() => alert('Hello from JSX!')}>Click Me</button>
      </header>
    </div>
  );
}

export default App; */
import React from 'react';
import Test from './Test'; // Import the external component

function App() {
  return (
    <div className="App">
      <h1>Main Application</h1>
      {/* Render the component like an HTML tag */}
      <Test /> 
    </div>
  );
}

export default App;