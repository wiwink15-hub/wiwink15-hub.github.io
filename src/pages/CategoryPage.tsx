import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticlesByCategory, articles } from "@/data/articles";

const CategoryPage = () => {
  const location = useLocation();
  const category = location.pathname.substring(1); // Remove leading slash
  const categoryArticles = category ? getArticlesByCategory(category) : [];
  
  const categoryNames: { [key: string]: string } = {
    "berita": "Berita",
    "science": "Science",
    "gaya-hidup": "Gaya Hidup",
    "hiburan": "Hiburan",
    "olahraga": "Olahraga",
    "ekonomi": "Ekonomi",
    "otomotif": "Otomotif",
    "bale-warga": "Bale Warga",
    "cek-fakta": "Cek Fakta"
  };

  const categoryName = category ? categoryNames[category] || category : "";
  const displayArticles = categoryArticles.length > 0 ? categoryArticles : articles.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">{categoryName}</h1>
            <p className="text-muted-foreground">Berita terkini seputar {categoryName.toLowerCase()}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayArticles.map((article) => (
              <ArticleCard
                key={article.id}
                id={article.id}
                title={article.title}
                category={article.category}
                image={article.image}
                date={article.date}
                excerpt={article.excerpt}
              />
            ))}
          </div>

          {categoryArticles.length === 0 && (
            <div className="text-center mt-12 p-8 bg-muted rounded-lg">
              <p className="text-muted-foreground">
                Belum ada artikel untuk kategori ini. Menampilkan artikel terbaru lainnya.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
