import { useState, useEffect } from 'react';
import CreatableSelect from 'react-select/creatable';
import { recipes } from './data';



export default function AddRecipe () {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [ingredients, setIngredients] = useState([]);
    const [instructions, setInstructions] = useState([]);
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
        setCategory(existing.value);
        return;
      }
      setCategoryOptions([...categoryOptions, { value: cleaned, label: cleaned }]);
      setCategory(cleaned);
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
                  onChange={() => {setCategory(category)}}
                  onCreateOption={handleCreate}
                  options={categoryOptions}
                  value={category}
                  formatCreateLabel={formatCreateLabel}
                  createOptionPosition='first'
                  />
                </div>
            <br/>
            <label>Ingredients (comma separated)</label>
            <input type='text' value={ingredients} onChange={(e) => setIngredients(e.target.value.split(','))}></input>
            <br/>
            <label>Instructions (comma separated)</label>
            <input type='text' value={instructions} onChange={(e) => setInstructions(e.target.value.split(','))}></input>
            <br/>
            <label>Image URL</label>
            <input type='text' value={imageURL} onChange={(e) => setImageUrl(e.target.value)}></input>
            <br/>
            <button type='submit'>Add Recipe</button>
        </form>
    </div> )
}