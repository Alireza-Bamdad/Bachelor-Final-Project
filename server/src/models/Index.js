// models/index.js
import Article from './Article.js';
import ArticleImage from './ArticleImage.js';
import Order from "./Orders.js";
import OrderItem from "./OrderItems.js";
import Product from "./Products.js";
import User from "./User.js";

Order.belongsTo(User, { foreignKey: "user_id" });
User.hasMany(Order, { foreignKey: "user_id" });

Order.hasMany(OrderItem, { foreignKey: "order_id" });
OrderItem.belongsTo(Order, { foreignKey: "order_id" });

OrderItem.belongsTo(Product, { foreignKey: "product_id" });
Product.hasMany(OrderItem, { foreignKey: "product_id" });


Article.hasMany(ArticleImage, { foreignKey: 'article_id' });
ArticleImage.belongsTo(Article, { foreignKey: 'article_id' });

export { Article, ArticleImage };
