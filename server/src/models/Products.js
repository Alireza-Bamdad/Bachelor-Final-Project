import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Category from './Category.js';

const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  category_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Category,
      key: 'id',
    },
    allowNull: false,
  },
  image_url: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  part_number: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,           
    validate: {
      len: [1, 120],
    },
  },
  brand: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  compatible_vehicles: {
    type: DataTypes.TEXT,   
    allowNull: true,
  },

  tags: {
    type: DataTypes.TEXT,   
    allowNull: true,
  },
}, {
  underscored: true,
  timestamps: true,
  indexes: [
    { fields: ['category_id'] },
    { fields: ['brand'] },
    { unique: true, fields: ['part_number'] },
  ],
});

Product.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(Product, { foreignKey: 'category_id' });

export default Product;
