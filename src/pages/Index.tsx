import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/data/articles";
import { Card } from "@/components/ui/card";

const Index = () => {
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 7);
  const popularArticles = articles.slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Article */}
              <div className="mb-8">
                <ArticleCard
                  id={featuredArticle.id}
                  title={featuredArticle.title}
                  category={featuredArticle.category}
                  image={featuredArticle.image}
                  date={featuredArticle.date}
                  featured
                />
              </div>

              {/* Latest Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestArticles.map((article) => (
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
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4 text-primary">TERPOPULER</h2>
                <div className="space-y-4">
                  {popularArticles.map((article, index) => (
                    <a
                      key={article.id}
                      href={`/artikel/${article.id}`}
                      className="flex gap-3 group"
                    >
                      <div className="flex-shrink-0">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-20 h-20 object-cover rounded"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">{article.category}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
