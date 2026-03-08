import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Layout } from './Components/Layout/Layout'
import { Home } from './Components/Home/Home'




const AppRoutes = () => {
  return <BrowserRouter>
    
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />}></Route>
      
      </Route>
    </Routes>
  
  </BrowserRouter>
}


function App() {
  
  return (
    <>
      <AppRoutes />
    </>
  )
}

export default App
