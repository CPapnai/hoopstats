export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;    //if article has no img
  publishedAt: string; 
  source: {
    name: string;
  };
}

export interface NewsResponse {
  articles: NewsArticle[];
  totalResults: number;
  status: string;
}