import React from 'react'
import { useState, useRef, useEffect } from "react";
import IngredientsList from "./components/IngredientsList";
import ClaudeRecipe from "./components/ClaudeRecipe";
import { getRecipeFromMistral } from "./api"

export default function Main() {
  const [ingredients, setIngredients] = useState([  ]); 

  function handleSubmit(formData) {
    const newIngredient = formData.get("ingredient");

    if (!newIngredient || newIngredient.trim() === "") return;

    // update state with new ingredient
    setIngredients((prev) => [...prev, newIngredient.trim()]);
  }

  // const ingredientsListItems = ingredients.map(ingredient => (
  //   <li key={ingredient}>{ingredient}</li>
  // )) shifted to ingredient list comp

  const [recipe, setRecipe] = React.useState("")

  // for the loading to track 

  const [loading, setLoading] = useState(false)

 


  async function getRecipe() {
    try{

      //when we click the button the loading become true  so the click function on buton will be disabled
      setLoading(true) // Start loading
      //from here  i will pass the array of ingredients the user inputs 
      const recipeMarkdown = await getRecipeFromMistral(ingredients)
      //recipeMarkdown gets the response return by the function
      setRecipe(recipeMarkdown)

  }catch (error){
    console.error("Error fetching recipe:", error)
  }finally {
    setLoading(false) //after geting the reponse or error the loading will be false  clikc funtion on the button will be enabled 
     }

  }

  const divRef = useRef()

  useEffect(() => {
    if (recipe !== "" && divRef !== undefined) {
      divRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe])

  return (
    <main className="part2">
      <form action={handleSubmit} className="add-ingredient-form" >
        <input
          type="text"
          placeholder="e.g Chicken"
          aria-label="Add ingredient"
          name="ingredient" // 👈 zaroori for FormData
        />
        <button type="submit">+ Add ingredient</button>
      </form>
      {/* if the ingrdient array is not emmpty then we will see the section but not the get-recipice-container bc we put another condition inside it when the length is greater than 3 then we will se the get recipie button     */}
      {ingredients.length > 0 && <IngredientsList
       forwardRef={divRef} ingredients={ingredients} getRecipe={getRecipe}  loading={loading}/>
       }

      {recipe && <ClaudeRecipe recipe={recipe} />}

    </main>
  );
}
