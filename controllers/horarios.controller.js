const Horarios = require("../models/horarios.model");

const createHorario = async (req, res) => {
  try {
    const { tipo, dia, hora, descripcion, destacado, orden } = req.body;
    
    const nuevoHorario = await Horarios.create({ 
      tipo, 
      dia, 
      hora, 
      descripcion,
      destacado: destacado || false,
      orden: orden || 0
    });
    
    res.status(201).json(nuevoHorario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getHorarios = async (req, res) => {
  try {
    const horarios = await Horarios.findAll({
      order: [['tipo', 'ASC'], ['orden', 'ASC'], ['id', 'ASC']]
    });
    res.json(horarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getHorariosByTipo = async (req, res) => {
  try {
    const { tipo } = req.params;
    const horarios = await Horarios.findAll({
      where: { tipo },
      order: [['orden', 'ASC'], ['id', 'ASC']]
    });
    res.json(horarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateHorario = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Horarios.update(req.body, { where: { id } });

    if (updated) {
      const horarioActualizado = await Horarios.findByPk(id);
      res.json(horarioActualizado);
    } else {
      res.status(404).json({ msg: "Horario no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteHorario = async (req, res) => {
  try {
    const { id } = req.params;
    await Horarios.destroy({ where: { id } });
    res.json({ msg: "Horario eliminado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createHorario,
  getHorarios,
  getHorariosByTipo,
  updateHorario,
  deleteHorario,
};

