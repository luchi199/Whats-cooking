import { ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <Link
      to=".."
      onClick={(e) => {
        e.preventDefault();
        navigate(-1); // go back one step in history
      }}
      className="flex items-center gap-2 hover:bg-base-200 px-2 py-1 rounded w-max"
    >
      <ChevronLeft size={20} />
      <p>Back</p>
    </Link>
  );
}
