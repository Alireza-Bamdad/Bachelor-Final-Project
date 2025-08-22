// models/index.js
import Article from './Article.js';
import ArticleImage from './ArticleImage.js';

Article.hasMany(ArticleImage, { foreignKey: 'article_id' });
ArticleImage.belongsTo(Article, { foreignKey: 'article_id' });

export { Article, ArticleImage };
