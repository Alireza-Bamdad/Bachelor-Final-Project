export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('products', 'part_number', {
    type: Sequelize.STRING,
    allowNull: true,
    unique: true,
  });

  await queryInterface.addColumn('products', 'brand', {
    type: Sequelize.STRING,
    allowNull: true,
  });

  await queryInterface.addColumn('products', 'compatible_vehicles', {
    type: Sequelize.JSON,
    allowNull: true,
  });

  await queryInterface.addColumn('products', 'tags', {
    type: Sequelize.JSON,
    allowNull: true,
    defaultValue: [],
  });

  await queryInterface.addIndex('products', ['category_id']);
  await queryInterface.addIndex('products', ['brand']);
  await queryInterface.addIndex('products', ['part_number'], { unique: true });
}

export async function down(queryInterface) {
  await queryInterface.removeIndex('products', ['part_number']);
  await queryInterface.removeIndex('products', ['brand']);
  await queryInterface.removeIndex('products', ['category_id']);

  await queryInterface.removeColumn('products', 'tags');
  await queryInterface.removeColumn('products', 'compatible_vehicles');
  await queryInterface.removeColumn('products', 'brand');
  await queryInterface.removeColumn('products', 'part_number');
}
