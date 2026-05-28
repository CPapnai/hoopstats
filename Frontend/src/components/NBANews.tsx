import { motion } from "framer-motion";
import { ExternalLink, Clock, Newspaper } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { type NewsArticle, type NewsResponse } from "@/types/news";

const NBANews = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get<NewsResponse>("http://localhost:8080/api/news")      // Calling Spring Boot NewsService
      .then((response) => {
        setArticles(response.data.articles || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch NBA news:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {articles.map((item, i) => (
        <motion.article
          key={item.url}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="bg-card border border-border rounded-lg overflow-hidden flex flex-col hover:border-primary/50 transition-colors group cursor-pointer"
          onClick={() => window.open(item.url, "_blank")}
        >
          {item.urlToImage && (
            <div className="h-40 w-full overflow-hidden">
              <img 
                src={item.urlToImage} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          <div className="p-5 flex flex-col flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-primary/10 text-primary">
                {item.source.name}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground ml-auto">
                <Clock className="w-3 h-3" />
                {new Date(item.publishedAt).toLocaleDateString()}
              </span>
            </div>

            <h3 className="text-foreground font-display font-bold text-base leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {item.title}
            </h3>

            <p className="text-muted-foreground font-body text-xs leading-relaxed mb-4 line-clamp-3">
              {item.description}
            </p>

            <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">
                Read Article
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </div>
        </motion.article>
      ))}

      {articles.length === 0 && (
        <div className="col-span-full py-10 text-center text-muted-foreground">
          <Newspaper className="mx-auto mb-2 opacity-20" size={40} />
          <p>No recent news found.</p>
        </div>
      )}
    </div>
  );
};

export default NBANews;