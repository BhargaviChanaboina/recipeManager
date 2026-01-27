import { RecipeContext } from './ctxt';
import './App.css';
import { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
export default function RecipeDetails () {
    const { id } = useParams();
    const navigator = useNavigate();
     const { recipes, deleteRecipe } = useContext(RecipeContext);
    const filtered = recipes.filter((r) => Number(r.id) === Number(id));
    const recipe = filtered?.length ? filtered[0] : null;

   const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete ${recipe.name} recipe? `)) {
            alert(`Recipe ${recipe.name} deleted successfully`);
            deleteRecipe(id);
            navigator('/');
        }  
   };

    return (
        <div>
            <div style={{display: 'flex', justifyContent:'space-between'}}>
                <button style={{display: 'flex', justifyContent: 'left', marginLeft: '3%', marginTop: '3%'}} className='search-btn' onClick={() => navigator('/')}>All recipes ↩</button>
                <div style = {{marginRight: '10%', marginTop: '3%'}}>
                    <button style = {{color: 'green'}} className='search-btn' onClick={() => navigator(`/edit/${id}`)}>Edit</button>&nbsp;&nbsp;
                    <button style = {{color: 'orange'}} className='search-btn' onClick={handleDelete}>Delete</button>
                </div>
            </div>
            <div>
                {!recipe && <div> <h4>Sorry no recipe found!</h4> </div>}
                {recipe && 
                <div>
                    <div className='recipeName'><h3 style = {{alignContent: 'center'}}>{recipe.name}</h3></div>
                    <img src={recipe.image} className = 'recipeImg'/>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                        
                        <span style={{marginLeft: '10%'}}>Difficulty : &nbsp;&nbsp;
                            {recipe.difficulty === 'Easy' && <span style={{color: 'green'}}><b>{recipe.difficulty}</b></span>}
                            {recipe.difficulty === 'Medium' && <span style={{color: 'orange'}}><b>{recipe.difficulty}</b></span>}
                            {recipe.difficulty === 'Hard' && <span style={{color: 'red'}}><b>{recipe.difficulty}</b></span>}
                        </span>
                      <span style={{marginRight: '10%'}}>⏱️  {recipe.cookingTime}</span>
                    </div>
                    <h4 style={{display: 'flex', justifyContent: 'left', marginLeft: '10%',marginRight: '10%'}}>Ingredients</h4>
                    <div>
                        <ul>
                            {recipe.ingredients.map((ing, ind) => (<div><li style={{listStyle: 'none', marginTop: '3px'}}>{ind+1}.&nbsp;&nbsp;{ing}</li></div>))}
                        </ul>
                    </div>
                    <div>
                        <h4 style={{display: 'flex', justifyContent: 'left', marginLeft: '10%'}}>Steps for cooking</h4>
                        <ul>
                            {recipe.instructions.map((ins, ind) => (<div><li style={{listStyle: 'none', marginTop: '3px'}}>{ind+1}.&nbsp;&nbsp;{ins}</li></div>))}
                        </ul>
                    </div>
                </div>
                }
            </div>
        </div>
    )
}