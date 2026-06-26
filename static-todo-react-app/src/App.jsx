
import './App.css'
import ProfileCard from './components/ProfileCard'
import Profiles from './components/ProfileContainer';

function App() {
  const cardName = Profiles[2].Name;
  const cardAge = Profiles[2].Age;
  const cardBio = Profiles[2].Bio;

  return (
      <ProfileCard Name={cardName} Age={cardAge} Bio={cardBio}/>
  ) 
}

export default App
