import About from '../components/about';
import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,  
} from "react-router-dom";
import About from '../components/about';
import Contact from '../components/contact';
import Signup from '../components/signup';
import Login from '../components/login';
import Home from '../components/home';
import { navbar } from '../components/navbar';


function App() {
  return (

<>
<router>
  <navbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/login" element={<Login />} />
  </Routes>

</router>


</>  );
}

export default App;
