import React from 'react'
import {Route, Routes } from 'react-router-dom'
import SignupPage from './pages/auth/signup/SignupPage'
import LoginPage from './pages/auth/login/LoginPage'
import Home from './pages/home/Home'
import Sidebar from './components/common/SideBar'
import RightPanel from './components/common/RightPanel'
import ProfilePage from './pages/profile/ProfilePage'
import NotificationPage from './pages/notification/NotificationPage'
import { Toaster } from 'react-hot-toast'
import { useQuery } from '@tanstack/react-query'

const App = () => {
  const {data:authUser,isLoading,error,isError} = useQuery({
    queryKey:['AuthUser'],
    queryFn:async () => {
      try {
        const res = await fetch('api/auth/checkAuth')
        const data = await res.json()
        if(data.error){
          throw new Error("UnAutherized")
        }
        return data
      } catch (error) {
        throw error
      }
    }
  })
  if(isLoading) return(
    <div className='h-screen flex justify-center items-center'></div>
  )
  return (
    <div className='flex mx-auto max-w-6xl'>
      <Toaster/>
      <Sidebar /> 
      <Routes>
        <Route path='/' element={ authUser ? <Home /> : <LoginPage/>}/>
        <Route path='/signup' element={<SignupPage />}/>
        <Route path='/login' element = {<LoginPage />}/>
        <Route path='/profile/:username' element = {<ProfilePage />}/>
        <Route path='/notifications/' element = {<NotificationPage />}/>
        <Route path='*' element = {<h1 className='mx-auto my-auto '>404 Page Not Found</h1>}/>
      </Routes>
      <RightPanel />
    </div>
  )
}

export default App