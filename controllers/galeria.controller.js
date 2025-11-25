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
    // Intentar obtener las imágenes de la base de datos
    let images = await Galeria.findAll({
      raw: true // Devolver objetos planos en lugar de instancias de Sequelize
    });
    
    // Validación exhaustiva: asegurarse de que images sea un array válido
    if (!images || !Array.isArray(images)) {
      console.warn("findAll() no devolvió un array válido, usando array vacío");
      return res.status(200).json([]);
    }
    
    // Si el array está vacío, devolverlo directamente
    if (images.length === 0) {
      return res.status(200).json([]);
    }
    
    // Si tenemos resultados, intentar ordenar por createdAt si existe
    // Verificar que al menos el primer elemento tenga createdAt
    const firstItem = images[0];
    const hasCreatedAt = firstItem && firstItem.createdAt !== undefined && firstItem.createdAt !== null;
    
    if (hasCreatedAt) {
      // Ordenar por createdAt (más recientes primero)
      images = images.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        
        // Si alguna fecha es inválida, no cambiar el orden
        if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) {
          return 0;
        }
        
        return dateB - dateA; // DESC
      });
    }
    
    // Devolver siempre un array (puede estar vacío o con datos)
    res.status(200).json(images);
  } catch (error) {
    console.error("Error detallado al obtener la galería:", error);
    console.error("Mensaje de error:", error.message);
    console.error("Nombre del error:", error.name);
    if (error.stack) {
      console.error("Stack trace:", error.stack);
    }
    
    // En caso de cualquier error, devolver array vacío con status 200
    // Esto evita que el frontend se rompa
    res.status(200).json([]);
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
