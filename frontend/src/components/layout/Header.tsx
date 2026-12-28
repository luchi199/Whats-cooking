import { Heart } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  return (
    <header className="flex justify-between items-center gap-8 bg-base-100 p-4 md:px-8 border border-base-300 border-b">
      <Link to="/" className="font-bold">
        What's cooking?
      </Link>

      {/* placeholder for user dropdown */}
      <Link to="/saved/">
        <Heart />
      </Link>
    </header>
  );
}
