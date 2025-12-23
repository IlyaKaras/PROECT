import './App.css'
import {
  Route,
  Routes,
  HashRouter,
  NavLink
} from 'react-router-dom'

import Profile from './pages/profile'
import Main from './pages/main'
import CardPage from './pages/card' 
import Genre from './components/genre'

function App() {
  return (
    <HashRouter>
      <div className="nav-container">
        <h2 className="logo-text">FILMOGRAM</h2>
        <NavLink to='/main'>Главная</NavLink>
        <NavLink to='/profile'>Профиль</NavLink>
      </div>
      <Routes>
        <Route path='/main' element={<Main/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/:title' element={<CardPage/>}></Route>
        <Route path='/:genre' element={<Genre/>}></Route>
      </Routes>
    </HashRouter>
  )
}

export default App
