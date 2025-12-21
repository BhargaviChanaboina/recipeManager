import logo from './logo.svg';
import './App.css';
import Recipes from './recipesList';
import AddRecipe from './addNewRecipe';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';



function App() {
  const navigate = useNavigate();
  const handleClick = () => {
  console.log('Add New Recipe Clicked');
  navigate('/add')
}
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
      </Routes>
      
    </div>
  );
}

export default App;
