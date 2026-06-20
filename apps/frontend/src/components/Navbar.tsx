export function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-2.5 fixed w-full z-20 top-0 left-0">
      <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
        <a href="/dashboard" className="flex items-center">
          <span className="self-center text-xl font-semibold whitespace-nowrap text-gray-800">DevTrack</span>
        </a>
        <div className="flex items-center space-x-4">
          <a href="/login" className="text-gray-600 hover:text-gray-900">Login</a>
          <a href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</a>
        </div>
      </div>
    </nav>
  );
}