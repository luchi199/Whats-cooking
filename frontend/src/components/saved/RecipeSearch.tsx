import { Search, X } from "lucide-react";

interface RecipeSearchTypes {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

export default function RecipeSearch({
  searchQuery,
  setSearchQuery,
}: RecipeSearchTypes) {
  return (
    <search className="flex gap-2">
      <label
        htmlFor="saved-recipes-search"
        className="flex gap-1 px-2 py-1 w-full h-max input"
      >
        {!searchQuery ? (
          <span className="p-2">
            <Search size={20} className="flex items-center text-9xl" />
          </span>
        ) : (
          <button
            onClick={() => setSearchQuery("")}
            className="hover:bg-base-200 p-2 rounded-full"
          >
            <X className="flex items-center text-9xl" size={20} />
          </button>
        )}
        <input
          id="saved-recipes-search"
          className="w-full"
          placeholder="Quick and Easy Focaccia..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </label>
      <button className="h-full btn btn-primary">Search</button>
    </search>
  );
}
