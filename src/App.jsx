import Header from './components/Header.jsx'
import './App.css'
import UserInput from './components/UserInput';

function App() {
  
  return (
    <>
      <Header
        title="Investment Calculator"
        subtitle="Plan your financial future" />

        <UserInput />
    </>
    
  )
}

export default App
