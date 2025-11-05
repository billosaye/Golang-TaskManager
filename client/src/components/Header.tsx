
const Header = () => (
  <header className="flex items-center justify-between px-4 py-2 bg-gray-800">
    <button className="text-white text-xl">&#9776;</button> {/* Hamburger menu */}
    <span className="font-bold text-lg text-gray-100 tracking-wider">CHORES</span>
    <span className="w-2 h-2 rounded-full bg-yellow-500"></span> {/* Status dot */}
  </header>
);

export default Header;

