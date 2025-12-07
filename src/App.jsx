import NavBar from './components/NavBar'

import './App.css'
import Home from './Pages/Home'
import Favorite from './Pages/Favorite'
import About from './Pages/About'
import { Route,Routes } from 'react-router-dom'
import { MovieProvider } from './contexts/MovieContext'
import Footer from './components/Footer'

function App(){
  return (
    <MovieProvider>
    <NavBar/>

    <main className='main-content'>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/favorites' element={<Favorite/>}/>
        <Route path='/about' element={<About/>}/>

      </Routes>
    </main>
    <Footer/>
    </MovieProvider>
  )
}



export default App
