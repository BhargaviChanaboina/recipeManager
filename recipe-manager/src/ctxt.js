import { createContext, useState } from 'react';
import { recipes as allRecipes } from './data';
// export const allRecipes = createContext(recipes);

export const RecipeContext = createContext();

export const RecipeProvider = ({children}) => {
    const [recipes, setRecipes] = useState(allRecipes);
    const addNewRecipe = (newRecipe) => {
        alert('new recipe added')
        setRecipes((prevRecipes) => [...prevRecipes, newRecipe]);
    }

    const editRecipe = (updatedRecipe) => {
        // const i = recipes.findIndex((r) => r.id === recipe.id);
        alert(`Recipe ${updatedRecipe.id} updated`);
        console.log(updatedRecipe)
       setRecipes(recipes.map(recipe => 
            Number(recipe.id) === Number(updatedRecipe.id) ? { ...updatedRecipe } : recipe
        ));
    }

    const deleteRecipe = (id) => {
       setRecipes((recipes).filter((r) => Number(r.id) != Number(id)));
    }

    return (<RecipeContext.Provider value = {{recipes, addNewRecipe, editRecipe, deleteRecipe}}>
        {children}
    </RecipeContext.Provider>)
}