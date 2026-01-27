import { useState, useEffect, useContext } from 'react';
import CreatableSelect from 'react-select/creatable';

import { RecipeContext } from './ctxt';

import { useNavigate } from 'react-router-dom';



export default function AddRecipe () {
    const { recipes, addNewRecipe } = useContext(RecipeContext);
    const navigator = useNavigate();
    const [name, setName] = useState('');
    const [category, setCategory] = useState(null);
    const [ingredients, setIngredients] = useState(['']);
    const [instructions, setInstructions] = useState(['']);
    const [imageURL, setImageUrl] = useState('');

    const [categoryOptions, setCategoryOptions] = useState([]);

    useEffect(() => {
        if (recipes.length) {
            const cats = recipes.map(recipe => recipe.category);
            const uniqueCats = [...new Set(cats)];
            const options = uniqueCats.map(cat => ({ value: cat, label: cat }));
            setCategoryOptions(options);
        }
    }, []);


    const formatCreateLabel = (inputValue) => `Create new category: "${inputValue}"`;


      const handleCreate = (inputValue) => {
      if (!inputValue || !inputValue.trim()) return;
      const cleaned = inputValue.trim();
      console.log(categoryOptions, inputValue)
      const existing = categoryOptions.find((op) => op.value.toLocaleLowerCase() === cleaned.toLowerCase())
      if (existing) {
        setCategory(existing);
        return;
      }
      setCategoryOptions([...categoryOptions, { value: cleaned, label: cleaned }]);
      setCategory({ value: cleaned, label: cleaned });
  }

  const handleCategoryChange = (selectedOption) => {
        setCategory(selectedOption);
};

const handleAddIngredient = () => {
    setIngredients([...ingredients, ''])
}

const handleAddRecipe = (e) => {
    e.preventDefault();
    addNewRecipe({
        name,
        category: category.value,
        ingredients,
        instructions,
        id: Number(new Date()),
        image: imageURL,
        cookingTime: '20 mins',
        difficulty: 'Easy'
    });
    setName('');
    setCategory(null);
    setIngredients(['']);
    setInstructions(['']);
    setImageUrl('');
    navigator('/');

}

const handleDeleteIngredient = (ind) => {
    const newIngredients = ingredients.filter((item, idx) => idx !== ind);
    if (!newIngredients.length) {
        newIngredients.push('');
    }
    setIngredients(newIngredients)
}

const handleUpdateIngredient = (value, ind) => {
    const updated = [...ingredients];
    updated[ind] = value;
    setIngredients(updated);
}

const handleUpdateInstruction = (value, ind) => {
    const updated = [...instructions];
    updated[ind] = value;
    setInstructions(updated);
}
const handleAddInstructions = () => {
    setInstructions([...instructions, ''])
}

const handleDeleteInstruction = (ind) => {
    const newInstruction = instructions.filter((item, idx) => idx !== ind);
    if (!newInstruction.length) {
        newInstruction.push('')
    }
    setInstructions(newInstruction)
}



    return ( <div>
        <form>
            <label>Name</label>
            <input type='text' value={name} onChange={(e) => setName(e.target.value)}></input>
            <br/>
            <label>Category</label>
            <div style={{width: '320px', marginTop: '10px'}}>
                  <CreatableSelect
                  isClearable
                  onChange={handleCategoryChange} 
                  onCreateOption={handleCreate}
                  options={categoryOptions}
                  value={category}
                  formatCreateLabel={formatCreateLabel}
                  createOptionPosition='first'
                  />
                </div>
            <br/>
            <label>Ingredients</label>
            <div>
                {ingredients.map((ingredient, ind) => (
                    (
                        <div>
                         <input type='text' value={ingredient} onChange={(e) => handleUpdateIngredient(e.target.value, ind)}></input>&nbsp;
                         <button type="button" onClick={handleAddIngredient}> + </button>&nbsp;
                         <button type="button" onClick={() => handleDeleteIngredient(ind)}> - </button>
                         </div>
                    )
                ))}
            </div>
            <br/>
            <label>Instructions (comma separated)</label>
             <div>
                {instructions.map((instruction, ind) => (
                    (
                        <div>
                         <input type='text' value={instruction} onChange={(e) => handleUpdateInstruction(e.target.value, ind)}></input>&nbsp;
                         <button type="button" onClick={handleAddInstructions}> + </button>&nbsp;
                         <button type="button" onClick={() => handleDeleteInstruction(ind)}> - </button>
                         </div>
                    )
                ))}
            </div>
            <br/>
            <label>Image URL</label>
            <input type='text' value={imageURL} onChange={(e) => setImageUrl(e.target.value)}></input>
            <br/>
            <button type='submit' onClick={handleAddRecipe}>Add Recipe</button>
        </form>
    </div> )
}