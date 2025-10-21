const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Horarios = sequelize.define("Horarios", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  tipo: {
    type: DataTypes.ENUM('misa', 'confesion'),
    allowNull: false,
  },
  dia: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  hora: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  destacado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  orden: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
});

module.exports = Horarios;

