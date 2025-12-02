import { Sequelize } from "sequelize";

const connection = new Sequelize("examenFinal", "root", "root", {
  host: "localhost",
  dialect: "mysql",
  port: 5432,
});

try {
  await connection.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

export default connection;