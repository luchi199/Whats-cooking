import { Outlet } from "react-router";
import Header from "./components/layout/Header";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-1 p-4 md:p-8">
        <div className="flex flex-col gap-6 mx-auto w-full max-w-250">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
export default App;
