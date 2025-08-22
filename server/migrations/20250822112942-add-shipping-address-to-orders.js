export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('orders', 'shipping_address', {
    type: Sequelize.STRING,
    allowNull: false,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.removeColumn('orders', 'shipping_address');
}
