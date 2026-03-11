import { InferenceClient } from "@huggingface/inference"

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. 
You don't need to use every ingredient they mention in your recipe. 
The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. 
Always prefer suggesting **Asian-style dishes**, especially **Pakistani or Indian recipes** that feel homely, flavorful, and simple to make. 
Format your response in markdown to make it easier to render to a web page.
`


// ✅ Use InferenceClient Creates a connection to Hugging Face’s API Uses your secret API key stored in .env
//Creating an instance of InferenceClient (like new InferenceClient(...))
const hf = new InferenceClient(import.meta.env.VITE_HF_API_KEY)

export async function getRecipeFromMistral(ingredientsArr) {
    //get array of ingredients and convert to to string b/c it will be passed to the ai so i generate the ans
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mixtral-8x7B-Instruct-v0.1",

            //This is the mesasge will me pass to the model The Hugging Face library (@huggingface/inference) automatically formats this messages array into a structure the AI model understands
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
            ],
            max_tokens: 1024,
            //“ This tells the model You are allowed to generate up to 1,024 tokens in your response.”
        })

        return response.choices[0].message.content
    } catch (err) {
        console.error("Error fetching recipe:", err)
    }
}



/*
we get the response frist like this a js object converted json data automatically by the  library  because of await 
{
  id: "chatcmpl-12345",
  object: "chat.completion",
  created: 1728820000,
  model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
  choices: [
    {
      index: 0,
      message: {
        role: "assistant",
        content: "Here’s a recipe you can make using your ingredients..."
      },
      finish_reason: "stop"
    }
  ]
}


so we use return response.choices[0].message.content this to extract what we need
*/