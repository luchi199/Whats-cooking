import RecipeCard from "./RecipeCard";

interface SavedRecipesListTypes {
  searchQuery: string;
}

export default function SavedRecipesList({
  searchQuery,
}: SavedRecipesListTypes) {
  return (
    <section className="gap-4 grid responsive-grid">
      <p>{searchQuery}</p>
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
      <RecipeCard />
    </section>
  );
}
