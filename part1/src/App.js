import './App.css';
import Mensaje from './Mensaje';

function Descripcion(){
  return <p>Esta es la app del curso full stack bootcamp</p>
}

function App() {
  return (
    <div className="App">
      <Mensaje color="red" message="Estamos trabajando"/>
      <Mensaje color="green" message="En un curso"/>
      <Mensaje color="yellow" message="De react"/>
      <Descripcion />
    </div>
  );
}

export default App;
