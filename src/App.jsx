import { useState } from 'react'
import './App.css'
import Products from './components/Products'
import CreateProduct from './components/CreateProduct'
import {Routes, Route} from 'react-router-dom'
import Navigation from './components/Navigation'
import Signup from './components/signup';
import Login from './components/login'

function App() {
  
  return (
    <>
    <Navigation/>

    <Routes>
      <Route path="/" Component={Products}/>
      <Route path="/create" Component={CreateProduct}/>
      <Route path="/signup" Component={Signup}/>
      <Route path="/login" Component={Login}/>
    </Routes>

    </>
  )
}
export default App