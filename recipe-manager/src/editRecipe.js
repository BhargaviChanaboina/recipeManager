import { useState, useEffect, useContext } from 'react';
import CreatableSelect from 'react-select/creatable';

import { RecipeContext } from './ctxt';
import { useParams, useNavigate } from 'react-router-dom';



export default function EditRecipe () {
    const { recipes, editRecipe } = useContext(RecipeContext);
    const navigator = useNavigate();
    const { id } = useParams();
    const recipe = recipes.filter((r) => Number(r.id) === Number(id));
    const recp = recipe.length ? recipe[0] : null;

    const [name, setName] = useState(recp?.name || '');
    const [category, setCategory] = useState(recp ? {value: recp.category, label: recp.category} : null);
    const [ingredients, setIngredients] = useState(recp?.ingredients || ['']);
    const [instructions, setInstructions] = useState(recp?.instructions || ['']);
    const [imageURL, setImageUrl] = useState(recp?.image || '');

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

const handleEditRecipe = (e) => {
    e.preventDefault();
    editRecipe({
        name,
        category: category.value,
        ingredients,
        instructions,
        id,
        image: imageURL,
        cookingTime: recp.cookingTime,
        difficulty: recp.difficulty
    });
    navigator('/')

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
            <button type='submit' onClick={handleEditRecipe}>Save changes</button>
        </form>
    </div> )
}