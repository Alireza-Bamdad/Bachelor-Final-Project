// migrations/xxxxxx-change-json-to-text.js
export async function up(queryInterface, Sequelize) {
  await queryInterface.changeColumn('products', 'compatible_vehicles', {
    type: Sequelize.TEXT,
    allowNull: true,
  });
  await queryInterface.changeColumn('products', 'tags', {
    type: Sequelize.TEXT,
    allowNull: true,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.changeColumn('products', 'compatible_vehicles', {
    type: Sequelize.JSON,
    allowNull: true,
  });
  await queryInterface.changeColumn('products', 'tags', {
    type: Sequelize.JSON,
    allowNull: true,
  });
}
