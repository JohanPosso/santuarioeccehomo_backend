const Galeria = require("../models/galeria");

// Crear nuevo elemento en galería
const createGaleria = async (req, res) => {
  try {
    const { titulo, descripcion, tipo } = req.body;
    const imageUrl = req.file ? req.file.location : null;

    const newItem = await Galeria.create({ 
      titulo,
      descripcion,
      imagen: imageUrl,
      tipo: tipo || 'imagen'
    });

    res.json({ msg: "Elemento creado exitosamente!", data: newItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar en la base de datos" });
  }
};

// Subir galería (legacy - mantener compatibilidad)
const uploadGaleria = async (req, res) => {
  try {
    const imageUrl = req.file.location;
    const { imagen } = req.body;

    await Galeria.create({ imagen: imageUrl, tipo: 'imagen' });

    res.json({ msg: "Imagen subida exitosamente!", imageUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar en la base de datos" });
  }
};

// Obtener todas las imágenes de la galería
const getGaleria = async (req, res) => {
  try {
    const images = await Galeria.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(images);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener la galería" });
  }
};

// Obtener un elemento por ID
const getGaleriaById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Galeria.findByPk(id);
    
    if (!item) {
      return res.status(404).json({ error: "Elemento no encontrado" });
    }
    
    res.json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el elemento" });
  }
};

// Actualizar elemento de galería
const updateGaleria = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, tipo } = req.body;
    
    const item = await Galeria.findByPk(id);
    
    if (!item) {
      return res.status(404).json({ error: "Elemento no encontrado" });
    }

    const updateData = {
      titulo,
      descripcion,
      tipo
    };

    // Si hay una nueva imagen, actualizarla
    if (req.file) {
      updateData.imagen = req.file.location;
    }

    await item.update(updateData);
    
    res.json({ msg: "Elemento actualizado exitosamente!", data: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar el elemento" });
  }
};

// Eliminar elemento de galería
const deleteGaleria = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Galeria.findByPk(id);
    
    if (!item) {
      return res.status(404).json({ error: "Elemento no encontrado" });
    }
    
    await item.destroy();
    
    res.json({ msg: "Elemento eliminado exitosamente!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el elemento" });
  }
};

module.exports = { 
  createGaleria,
  uploadGaleria, 
  getGaleria,
  getGaleriaById,
  updateGaleria,
  deleteGaleria
};
