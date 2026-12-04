import './App.css'
import Main from './components/main/Main'
import Footer from './components/footer/Footer'
import ServerWaker from './components/serverWaker/ServerWaker'


function App() {

  return (
    <div id='app-wrapper'>
      <ServerWaker />
      <Main />
      <Footer />
    </div>
  )
}

export default App
