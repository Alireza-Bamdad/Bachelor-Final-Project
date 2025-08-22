// models/ArticleImage.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ArticleImage = sequelize.define('ArticleImage', {
  article_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Articles',
      key: 'id',
    },
    allowNull: false,
  },
  image_url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  underscored: true,
  timestamps: true,
});

export default ArticleImage;
