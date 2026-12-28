import { Link } from "react-router";

export default function RecipeCard() {
  return (
    <div className="bg-base-100 card-border card card-side">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          alt="Movie"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Recipe Name</h2>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
          corrupti ratione distinctio quos unde ipsum fuga quasi.
        </p>
        <div className="justify-end card-actions">
          <Link to="/recipe-details" className="btn btn-secondary">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
