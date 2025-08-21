import { useTheme } from '../hooks/useTheme'

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="bg-white/70 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Travel Planner
        </h1>

        <div className="flex items-center gap-4">
          <nav className="text-sm text-gray-600 dark:text-gray-300">
            <a className="hover:text-black dark:hover:text-white" href="/">
              Itinerario
            </a>
          </nav>

          <button onClick={() => {
            console.log("theme actual:", theme);
            toggleTheme();
          }}> {theme === "light" ? "🌙" : "☀️"} </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar