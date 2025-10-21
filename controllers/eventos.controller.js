const Eventos = require("../models/eventos.model");
const { Op } = require("sequelize");

const createEvento = async (req, res) => {
  try {
    const { titulo, descripcion, fecha_inicio, fecha_fin, hora, ubicacion, color, tipo } = req.body;
    const imagen = req.file ? req.file.location : null; // URL completa de S3
    
    const nuevoEvento = await Eventos.create({ 
      titulo, 
      descripcion, 
      fecha_inicio,
      fecha_fin: fecha_fin || fecha_inicio,
      hora,
      ubicacion,
      imagen,
      color: color || '#3b82f6',
      tipo
    });
    
    res.status(201).json(nuevoEvento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getEventos = async (req, res) => {
  try {
    const eventos = await Eventos.findAll({
      order: [['fecha_inicio', 'ASC']]
    });
    res.json(eventos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getEventosByMes = async (req, res) => {
  try {
    const { year, month } = req.params;
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const eventos = await Eventos.findAll({
      where: {
        fecha_inicio: {
          [Op.between]: [startDate, endDate]
        }
      },
      order: [['fecha_inicio', 'ASC']]
    });
    res.json(eventos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getEventoById = async (req, res) => {
  try {
    const { id } = req.params;
    const evento = await Eventos.findByPk(id);
    
    if (evento) {
      res.json(evento);
    } else {
      res.status(404).json({ msg: "Evento no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateEvento = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    
    if (req.file) {
      updateData.imagen = req.file.location; // URL completa de S3
    }

    const [updated] = await Eventos.update(updateData, { where: { id } });

    if (updated) {
      const eventoActualizado = await Eventos.findByPk(id);
      res.json(eventoActualizado);
    } else {
      res.status(404).json({ msg: "Evento no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteEvento = async (req, res) => {
  try {
    const { id } = req.params;
    await Eventos.destroy({ where: { id } });
    res.json({ msg: "Evento eliminado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createEvento,
  getEventos,
  getEventosByMes,
  getEventoById,
  updateEvento,
  deleteEvento,
};

