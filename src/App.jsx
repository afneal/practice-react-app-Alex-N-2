import ProfileCard from './components/ProfileCard';
import Profiles from './components/ProfileContainer';
import backgroundImage from './assets/backgroundImage.jpg';
import './App.css'

function App() {


  return (
    <>
      <div style=
        {{
          backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover',
          backgroundPosition: 'center', minHeight: '100vh', margin: '0', padding: '0'
        }}>

        <h1 className="header">User Profiles</h1>
        <div className="app-container">
          {Profiles.map(user => (<ProfileCard name={user.name}
            age={user.age} bio={user.bio} />))}
        </div>
      </div>


    </>
  )
}

export default App

