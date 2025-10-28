import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Music2, Search } from "lucide-react";
import { Button } from "./ui/button";

export const Header = () => {
  const currentDate = new Date().toLocaleDateString('id-ID', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  const menuItems = [
    { title: "BERITA", path: "/berita" },
    { title: "SCIENCE", path: "/science" },
    { title: "GAYA HIDUP", path: "/gaya-hidup" },
    { title: "HIBURAN", path: "/hiburan" },
    { title: "OLAHRAGA", path: "/olahraga" },
    { title: "EKONOMI", path: "/ekonomi" },
    { title: "OTOMOTIF", path: "/otomotif" },
    { title: "BALE WARGA", path: "/bale-warga" },
    { title: "CEK FAKTA", path: "/cek-fakta" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      {/* Top Bar */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Music2 className="w-4 h-4" />
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              {currentDate}
            </div>
          </div>
        </div>
      </div>

      {/* Logo and Search */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground font-bold text-xl px-4 py-2 rounded">
              BERITA<span className="font-light">UPDATE</span>
            </div>
          </Link>
          <Link to="/pencarian">
            <Button variant="outline" size="icon">
              <Search className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6 overflow-x-auto py-3">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};
