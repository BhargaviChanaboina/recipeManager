import logo from './logo.svg';
import './App.css';
import Recipes from './recipesList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h3>Recipe Manager</h3>
      </header>
      <Recipes/>
    </div>
  );
}

export default App;
