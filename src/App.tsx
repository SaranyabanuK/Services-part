// src/App.tsx
import React from "react";
import Services from "./components/Services";

const App: React.FC = () => {
  return (
    <div className="App">
      <h1>Our Services</h1>
      <Services />
    </div>
  );
};

export default App;
