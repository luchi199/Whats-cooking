import { Play } from "lucide-react";
import BackButton from "../components/ui/BackButton";
import recipe from "../../../data/test-recipe.json";
import { useEffect, useState } from "react";

type Ingredient = {
  ingredient: string;
  measure: string;
};

export default function RecipeDetailsPage() {
  const [ingredients, setIngredients] = useState<Array<Ingredient>>([]);

  useEffect(() => {
    const ingredientList = [];

    for (let index = 1; index < 50; index++) {
      if (recipe[`strIngredient${index}`]?.trim())
        ingredientList.push({
          ingredient: recipe[`strIngredient${index}`]?.trim(),
          measure: recipe[`strMeasure${index}`]?.trim(),
        });
      else break;
    }

    setIngredients(ingredientList);
  }, [recipe]);

  return (
    <>
      <BackButton />

      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center gap-3">
          <h1 className="heading-1">{recipe.strMeal}</h1>
          <button className="hidden btn btn-secondary">
            <Play size={20} />
            Start
          </button>
        </div>

        <div className="flex md:flex-row flex-col gap-6 w-full">
          <div className="flex flex-col gap-2 w-full md:min-w-1/2 md:max-w-1/2">
            <div className="collapse bg-base-100 border border-base-300 w-full">
              <input
                id="thumbnail"
                type="radio"
                name="my-accordion-1"
                className="peer hidden"
                defaultChecked
              />
              <label
                htmlFor="thumbnail"
                className="peer-checked:hidden collapse-title block font-semibold"
              >
                Thumbnail
              </label>
              <div className="collapse-content p-0 w-full">
                <img
                  src={recipe.strMealThumb}
                  className="rounded-box w-full"
                  alt={recipe.strMeal}
                />
              </div>
            </div>

            <div className="collapse bg-base-100 border border-base-300 w-full">
              <input
                id="video"
                type="radio"
                name="my-accordion-1"
                className="peer hidden"
              />
              <label
                htmlFor="video"
                className="peer-checked:hidden collapse-title block font-semibold"
              >
                Watch Video
              </label>
              <div className="collapse-content p-0 w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${recipe.strYoutube.split("v=")[1]}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="rounded-box w-full aspect-video"
                ></iframe>
              </div>
            </div>
          </div>

          <section className="flex flex-col gap-2 w-full">
            <h2 className="heading-2">Ingredients</h2>
            <table className="table w-full">
              {/* <thead className="">
                <tr>
                  <th className="p-0">Ingredients</th>
                  <th>Measurement</th>
                </tr>
              </thead> */}
              <tbody>
                {ingredients.map((item, index) => (
                  <tr key={index}>
                    <td className="p-0">{item.ingredient}</td>
                    <td>{item.measure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="heading-2">Instructions</h2>
        <p>{recipe.strInstructions}</p>
      </section>
    </>
  );
}
