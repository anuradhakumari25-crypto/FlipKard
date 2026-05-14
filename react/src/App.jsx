
import Profile from './components/Profile';
import profile from './assets/profile.jpeg';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Profile Section</h1>

      <Profile
        image={profile}
        name="Anuradha"
        age="20"
      />
    </div>
  );
}

export default App;