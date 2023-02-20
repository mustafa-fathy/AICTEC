import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
function App() {
  return (
    <div>
      <HeaderNavbar />
      <Home />
      <About />
    </div>
  );
}
export default App;
