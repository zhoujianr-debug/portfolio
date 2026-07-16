import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles, Settings } from "lucide-react";

const navItems = [
  { path: "/", label: "首页" },
  { path: "/project", label: "项目" },
  { path: "/competitive", label: "竞品分析" },
  { path: "/thoughts", label: "思考" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "glass py-3 shadow-medium" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">Portfolio</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/admin"
              className="p-2.5 rounded-xl text-text-secondary hover:text-primary hover:bg-surface-light transition-colors"
              title="内容管理后台"
            >
              <Settings className="w-5 h-5" />
            </Link>
            <a
              href="mailto:hello@example.com"
              className="btn-primary"
            >
              联系我
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-xl bg-surface-light text-text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden glass mt-2 mx-4 rounded-2xl overflow-hidden">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-primary bg-primary/10"
                    : "text-text-secondary hover:text-text-primary"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              className="block px-4 py-3 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-light"
              onClick={() => setIsMenuOpen(false)}
            >
              内容管理后台
            </Link>
            <a
              href="mailto:hello@example.com"
              className="block px-4 py-3 rounded-xl text-sm font-medium text-white bg-primary text-center mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              联系我
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}