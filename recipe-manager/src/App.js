import logo from './logo.svg';
import './App.css';
import Recipes from './recipesList';
import AddRecipe from './addNewRecipe';
import RecipeDetails from './recipeDetails';
import EditRecipe from './editRecipe';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';



function App() {
  const navigate = useNavigate();
  return (
    <div className="App">
      <header className="App-header">
        <div className='homeHeader'>
          <div className='title'><h3>Recipe Manager 🥗</h3></div>
          <div className='headerItem' onClick={() => navigate('/')}>&nbsp;&nbsp;&nbsp;<h4>Home</h4>&nbsp;&nbsp;&nbsp;</div>
          <div className='headerItem' onClick = {()=> navigate('/add')}>&nbsp;&nbsp;&nbsp;<h4>+ Add new recipe </h4>&nbsp;&nbsp;&nbsp;</div>
        </div>
      </header>
      <Routes>
        <Route path = '/' element = {<Recipes/>}></Route>
        <Route path = '/add' element = {<AddRecipe/>}></Route>
        <Route path = '/recipe/:id' element = { <RecipeDetails />}> </Route>
        <Route path = '/edit/:id' element = { <EditRecipe />}> </Route>
      </Routes>
      
    </div>
  );
}

export default App;
