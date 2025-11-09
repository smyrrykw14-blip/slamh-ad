import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Main from './Main';
import Login from './Login';

// export const serverRoute = 'http://localhost:8080'
// export const serverRoute = "https://salamh2-se-yrp7.onrender.com";
export const serverRoute = "https://s-server-1.onrender.com";
export const token = localStorage.getItem('token')
function App() {
  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route element={<Main/>} path='/'/>
            <Route element={<Login/>} path='/login'/>
          </Routes>
      
      </BrowserRouter>
    </div>
  );
}

export default App;
