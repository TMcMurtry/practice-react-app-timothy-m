
import './App.css'
import ProfileCard from './components/ProfileCard'
import Profiles from './components/ProfileContainer';

function App() {
  // const cardName = Profiles.Name;
  // const cardAge = Profiles.Age;
  // const cardBio = Profiles.Bio;

  return (
    <div>
      {Profiles.map((profile) => <ProfileCard Name={profile.Name} Age={profile.Age} Bio={profile.Bio}/>)}
    </div>
  ) 
}

export default App
