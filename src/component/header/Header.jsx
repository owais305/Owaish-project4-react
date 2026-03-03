import { Link } from "react-router-dom"
import { Menu, User, X } from "lucide-react"
import { useState } from "react"

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg border-b border-slate-700">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-[12vh] text-white">

        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide text-blue-400 hover:text-blue-300 transition duration-300 cursor-pointer">
          MyStore
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex gap-10 text-lg font-medium">
            <li>
              <Link className="hover:text-blue-400 transition duration-300" to="/">Home</Link>
            </li>
            <li>
              <Link className="hover:text-blue-400 transition duration-300" to="/product">Product</Link>
            </li>
            <li>
              <Link className="hover:text-blue-400 transition duration-300" to="/addproduct">Add Product</Link>
            </li>
          </ul>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-4 items-center">
          <Link to="/login">
            <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition duration-300 shadow-md">
              Login
            </button>
          </Link>
          <Link
            to="/signup"
            className="border border-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition duration-300"
          >
            Signup
          </Link>
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center gap-5">
          <Link to="/login">
            <User size={26} className="hover:text-blue-400 transition duration-300" />
          </Link>

          {mobileMenu ? (
            <X
              size={28}
              className="cursor-pointer hover:text-blue-400 transition duration-300"
              onClick={() => setMobileMenu(false)}
            />
          ) : (
            <Menu
              size={28}
              className="cursor-pointer hover:text-blue-400 transition duration-300"
              onClick={() => setMobileMenu(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 flex flex-col items-center gap-6 py-6 text-lg font-medium animate-slideDown">
          <Link onClick={() => setMobileMenu(false)} className="hover:text-blue-400 transition" to="/">Home</Link>
          <Link onClick={() => setMobileMenu(false)} className="hover:text-blue-400 transition" to="/product">Product</Link>
          <Link onClick={() => setMobileMenu(false)} className="hover:text-blue-400 transition" to="/addproduct">Add Product</Link>
          <Link onClick={() => setMobileMenu(false)} className="hover:text-blue-400 transition" to="/signup">Signup</Link>
        </div>
      )}

    </header>
  )
}

export default Header