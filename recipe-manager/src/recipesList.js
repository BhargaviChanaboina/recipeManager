import react, {useState } from 'react';
import { recipes } from './data';
import './App.css'

export default function Recipes () {

    const [ recipeName, setRecipeName ] = useState('');
console.log(recipes)
    const updateRecipeName = () => {
        
    }

    return (
        <div>
            <div style={{display: 'flex', marginBlockStart: '10px'}}>
                <input type='text' className='searchInput' onClick={() => updateRecipeName}></input>&nbsp;
                <button className='search-btn'>Search</button>
            </div>
            <div className='grid'>
            {recipes.map(element => (
                (<div className='item'>
                    <img className= 'recipeImage' src={element.image}/>
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span >{element.name}</span>
                        <span > | </span>
                        <span >{element.category}</span>
                        <span > | </span>
                        <span > {element.difficulty} &nbsp;
                            {element.difficulty === 'Easy' && <img src="/circle-green.png" alt="Easy"></img>} 
                             {element.difficulty === 'Medium' && <img src="/circle-yellow.png" alt="Medium"></img>} 
                        {element.difficulty === 'Hard' && <img src="/circle-red.png" alt="Hard"></img>} 
                        </span>
                        {/* {element.difficulty === 'Easy' && <img src="/circle-green.png" alt="Easy"></img>} 
                        {element.difficulty === 'Medium' && <img src="/circle-yellow.png" alt="Medium"></img>} 
                        {element.difficulty === 'Hard' && <img src="/circle-red.png" alt="Hard"></img>}  */}
                    </div>
                   
                    
                </div>)
                
            ))}

            
        </div>
        </div>
        
    )

}