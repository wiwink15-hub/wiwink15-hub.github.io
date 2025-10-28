import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Music2 } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="bg-primary text-primary-foreground font-bold text-xl px-4 py-2 rounded inline-block mb-4">
              BERITA<span className="font-light">UPDATE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Portal berita terkini dan terpercaya untuk informasi lokal dan nasional.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Kategori</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/berita" className="text-muted-foreground hover:text-primary">Berita</Link></li>
              <li><Link to="/science" className="text-muted-foreground hover:text-primary">Science</Link></li>
              <li><Link to="/gaya-hidup" className="text-muted-foreground hover:text-primary">Gaya Hidup</Link></li>
              <li><Link to="/hiburan" className="text-muted-foreground hover:text-primary">Hiburan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Informasi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tentang" className="text-muted-foreground hover:text-primary">Tentang Kami</Link></li>
              <li><Link to="/kontak" className="text-muted-foreground hover:text-primary">Kontak</Link></li>
              <li><Link to="/redaksi" className="text-muted-foreground hover:text-primary">Redaksi</Link></li>
              <li><Link to="/pedoman" className="text-muted-foreground hover:text-primary">Pedoman Media Siber</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Ikuti Kami</h3>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Music2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Berita Update. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
