const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Galeria = sequelize.define("Galeria", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  imagen: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  tipo: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'imagen',
    validate: {
      isIn: [['imagen', 'video']]
    }
  },
});

module.exports = Galeria;
