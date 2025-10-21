const Personal = require("../models/personal.model");

const createPersonal = async (req, res) => {
  try {
    const { nombre, cargo, orden, activo } = req.body;
    const foto = req.file ? req.file.location : null; // URL completa de S3
    
    const nuevoPersonal = await Personal.create({ 
      nombre, 
      cargo, 
      foto, 
      orden: orden || 0,
      activo: activo !== undefined ? activo : true
    });
    
    res.status(201).json(nuevoPersonal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPersonal = async (req, res) => {
  try {
    const personal = await Personal.findAll({
      where: { activo: true },
      order: [['orden', 'ASC'], ['id', 'ASC']]
    });
    res.json(personal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllPersonal = async (req, res) => {
  try {
    const personal = await Personal.findAll({
      order: [['orden', 'ASC'], ['id', 'ASC']]
    });
    res.json(personal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePersonal = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, cargo, orden, activo } = req.body;
    
    const updateData = { nombre, cargo, orden, activo };
    
    if (req.file) {
      updateData.foto = req.file.location; // URL completa de S3
    }

    const [updated] = await Personal.update(updateData, { where: { id } });

    if (updated) {
      const personalActualizado = await Personal.findByPk(id);
      res.json(personalActualizado);
    } else {
      res.status(404).json({ msg: "Personal no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePersonal = async (req, res) => {
  try {
    const { id } = req.params;
    await Personal.destroy({ where: { id } });
    res.json({ msg: "Personal eliminado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createPersonal,
  getPersonal,
  getAllPersonal,
  updatePersonal,
  deletePersonal,
};

