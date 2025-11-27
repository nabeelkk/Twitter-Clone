import React from 'react'
import {Route, Routes } from 'react-router-dom'
import SignupPage from './pages/auth/signup/SignupPage'
import LoginPage from './pages/auth/login/LoginPage'
import Home from './pages/home/Home'
import Sidebar from './components/common/SideBar'
import RightPanel from './components/common/RightPanel'

const App = () => {
  return (
    <div className='flex mx-auto max-w-6xl'>
      <Sidebar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/signup' element={<SignupPage />}/>
        <Route path='/login' element = {<LoginPage />}/>
      </Routes>
      <RightPanel />
    </div>
  )
}

export default App