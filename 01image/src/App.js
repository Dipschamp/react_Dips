
import './App.css';
import Imageprops from './Image';
import deets_digital from './assets/deets_digital_logo.jpg';
import amazon from './assets/Amazon.jpg';    
import ftn from './assets/flythenest.jpg';  

function App() {
  return (
    <> 
      {/* Using import method (works because image is inside src/assets) */}
      <img src={deets_digital} alt="Deets Digital logo" />

      {/* Passing image as prop */}
      <Imageprops image={deets_digital} name="deets"/>
      <Imageprops image={ftn} name="Flythenest" />
      <Imageprops image={amazon} name="Amazon" />
    </>
  );
}

export default App;
