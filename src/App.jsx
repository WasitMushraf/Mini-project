import React, { useState } from 'react';
import ProfileCard from './Components/ProfileCard';
import HobbyList from './Components/HobbyList';
import ToggleThemeButton from './Components/ToggleThemeButton';
import './App.css';

function App() {
  // 1. Theme State (Light ya Dark)
  const [darkMode, setDarkMode] = useState(false);

  // 2. Hobbies ki list yahan rakhi hai
  const [hobbies, setHobbies] = useState(["Coding", "Cricket", "Gaming"]);
  
  // 3. New Hobby likhne ke liye state
  const [inputText, setInputText] = useState("");

  // Theme badalne ka function
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Hobby Add karne ka function
  const addHobby = () => {
    if (inputText !== "") {
      setHobbies([...hobbies, inputText]); // Purani hobbies + nayi hobby
      setInputText(""); // Input khali kardo
    }
  };

  // Hobby Delete karne ka function
  const deleteHobby = (indexToDelete) => {
    const newHobbies = hobbies.filter((_, index) => index !== indexToDelete);
    setHobbies(newHobbies);
  };

  return (
    // Agar darkMode true hai to 'dark-mode' class lagao, warna 'light-mode'
    <div className={`app-container ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      
      <div className="dashboard">
        <ToggleThemeButton darkMode={darkMode} toggleTheme={toggleTheme} />

        {/* Profile Card ko data bhej rahe hain */}
        <ProfileCard 
          name="Ali Khan" 
          role="React Developer" 
          email="ali@test.com" 
          image="https://avatar.iran.liara.run/public/50"
        />

        {/* Hobby Input Section */}
        <div className="add-hobby-box">
          <input 
            type="text" 
            placeholder="New hobby likhein..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button onClick={addHobby}>Add</button>
        </div>

        {/* List ko hobbies bheji aur delete function bhi bheja */}
        <HobbyList hobbies={hobbies} onDelete={deleteHobby} />
      </div>
    </div>
  );
}

export default App;