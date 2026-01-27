import {useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { recipes } from './data';
import { useContext } from 'react';
import { RecipeContext } from './ctxt';
import './App.css'



export default function Recipes () {
    const { recipes } = useContext(RecipeContext);

    const navigator = useNavigate();

    const [ recipeName, setRecipeName ] = useState('');
    const [recipeList, setRecipeList ] = useState([]);
    const [categories, setCategories ] = useState(['All']);
    const [category, setCategory ] = useState('All');

    useEffect(() => {
        if (recipes.length) {
            const cats = recipes.map(recipe => recipe.category);
            const uniqueCats = ['All', ...new Set(cats)];
            setCategories(uniqueCats);
        }
}, [recipes]);

    useEffect(() => {
        setRecipeList(recipes);
    }, [recipes]);

    const filterRecipes = (e, cat) => {
        let tempCategory = cat || category;
        let filtered = recipes;
        if (tempCategory !== 'All') {
            filtered = recipes.filter(recipe => recipe.category === tempCategory);
        }
        if (recipeName.trim()) {
            filtered = filtered.filter(recipe => recipe.name.toLowerCase().includes(recipeName.toLowerCase()));
        }
        setRecipeList(filtered);
    }

    const recipesClear = () => {
        setRecipeList(recipes);
        setRecipeName('');
        setCategory('All');
    }

    const recipeNameChange = (e) => {
        if (e.key === 'Enter') {
            filterRecipes();
        }
        setRecipeName(e.target.value);
    }

    const updateRecipeCategory = (cat) => {
        setCategory(cat);
        filterRecipes(null, cat);
    }

    return (
        <div>
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <div style={{ display: 'flex', width: '80%', marginTop: '20px' }}>
                    <input type='text' value ={recipeName} className='searchInput' 
                        onChange={(e) => setRecipeName(e.target.value)}
                        onKeyDown={(e) => recipeNameChange(e)}
                        >
                    </input>&nbsp;
                    {categories.length > 0 && 
                        <select onChange={(e)=> updateRecipeCategory(e.target.value)} className='search-select' value={category}>
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    }&nbsp;
                    {(recipeName || category !== 'All') && <button className='search-btn' onClick={recipesClear}>Clear</button>}&nbsp;
                    <button className='search-btn' onClick={filterRecipes}>Search</button>
                </div>
            </div>
            
            { recipeList?.length > 0 && <div className='grid'>
                {recipeList?.length && recipeList.map(element => (
                    (<div className='item' onClick={()=> navigator(`/recipe/${element.id}`)}>
                        <img className= 'recipeImage' src={element.image} alt={element.name}/>
                        <div style={{display: 'flex', justifyContent: 'space-between'}}>
                            <span >{element.name}</span>
                            <span style={{color: 'rgb(211, 205, 205)'}}> | </span>
                            <span >{element.category}</span>
                            <span style={{color: 'rgb(208, 200, 200)'}}> | </span>
                            <span > {element.difficulty} &nbsp;
                                {element.difficulty === 'Easy' && <img src="/circle-green.png" alt="Easy"></img>} 
                                {element.difficulty === 'Medium' && <img src="/circle-yellow.png" alt="Medium"></img>} 
                            {element.difficulty === 'Hard' && <img src="/circle-red.png" alt="Hard"></img>} 
                            </span>
                        </div>    
                    </div>)
                ))}
            </div>}
            {!recipeList?.length && <div style={{marginTop: '20px'}}>Sorry, no recipes found 😞</div>}
        </div>
        
    )

}