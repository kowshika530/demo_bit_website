import {Link,Routes,Route} from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import About from './pages/About';
import Department from './pages/Department';
import Contact from './pages/Contact';
function App(){
  return (
   <div>
      <h1 style={{textAlign:'center'}}>Bannari Amman Institute Of Technology</h1>
      {/* nav bar */}
      <nav>
        <ul style={{listStyle:'none',display:'flex',gap:'20px',justifyContent:'center'}}>
        <li>
          <Link to='/'>Home</Link>
        </li>
        <li>
           <Link to='/about'>About</Link>
        </li>
        <li>
            <Link to='/department'>Department</Link>
        </li>
        <li>
            <Link to='/contact'>Contact</Link>
        </li>
         </ul>
      </nav>
      {/* routing */}
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/department' element={<Department />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
      </Routes>
   </div>
  );
}
export default App;
