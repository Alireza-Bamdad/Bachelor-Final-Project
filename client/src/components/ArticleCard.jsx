// src/components/ArticleCard.jsx
import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div className="w-44 sm:w-52 lg:w-60 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="aspect-video bg-gray-100">
        {article.cover && (
          <img
            src={article.cover}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="p-3 space-y-2">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-800 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-gray-600 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex justify-end">
          <Link
            to={`/blog/${article.id}`}
            className="text-[11px] sm:text-xs px-2 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            ادامه مطلب
          </Link>
        </div>
      </div>
    </div>
  );
}
