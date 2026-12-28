import { useState } from "react";
import SavedRecipesList from "../components/saved/SavedRecipesList";
import RecipeSearch from "../components/saved/RecipeSearch";

export default function SavedRecipesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="heading-1">Saved Recipes</h1>
        <p>Manage your saved recipes.</p>
      </div>

      <RecipeSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <SavedRecipesList searchQuery={searchQuery} />
    </>
  );
}
