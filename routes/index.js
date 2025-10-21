const express = require("express");
const InformacionController = require("../controllers/informacion.controller");
const GaleriaController = require("../controllers/galeria.controller");
const uploadFileMiddleware = require("../middleware/uploadFile.middleware");
const Servicio = require("../controllers/servicios.controller");
const BlogController = require("../controllers/blog.controller");
const sendMail = require("../controllers/sendEmail.controller");
const loginController = require("../controllers/login.controller");
const userController = require("../controllers/user.controller");
const roleController = require("../controllers/role.controller");
const PersonalController = require("../controllers/personal.controller");
const HorariosController = require("../controllers/horarios.controller");
const EventosController = require("../controllers/eventos.controller");

function allRoutes(app) {
  const router = express.Router();

  // 🟢 Autenticación y roles
  router.post("/token", loginController.loginUser);
  router.post("/crear-role", roleController.createRole);
  router.get("/find-role", roleController.getRoles);

  // 🟢 Gestión de usuarios
  router.post("/crear", userController.createUser);
  router.get("/get-usuarios", userController.verUsers);
  router.delete("/delete-usuarios/:id", userController.deleteUser);
  router.put("/edit-usuarios/:id", userController.editUser);

  // 🟢 Rutas con subida de archivos
  router.post(
    "/crear-data",
    uploadFileMiddleware.array("image", 3),
    InformacionController.createInformacion
  );
  router.post(
    "/subir-foto",
    uploadFileMiddleware.single("image"),
    GaleriaController.uploadGaleria
  );
  router.post("/crear-servicio", Servicio.createServicio);
  router.post(
    "/createblog",
    uploadFileMiddleware.single("image"),
    BlogController.createBlog
  );

  // 🟢 Otras rutas
  router.post("/sendmail", sendMail);

  // 🟢 Rutas GET
  router.get("/find-data", InformacionController.getInformacion);
  router.get("/find-galeria", GaleriaController.getGaleria);
  router.get("/find-servicio", Servicio.getServicios);
  router.get("/findblog", BlogController.getBlog);
  router.get("/findblog/:id", BlogController.getBlogById);

  // 🟢 Rutas PUT
  router.put(
    "/edit-data",
    uploadFileMiddleware.fields([
      { name: "logo", maxCount: 1 },
      { name: "imagen_sec1", maxCount: 1 },
      { name: "imagen_sec2", maxCount: 1 },
    ]),
    InformacionController.editeInformacion
  );
  router.put("/update-servicio/:id", Servicio.updateServicio);
  router.put(
    "/editblog/:id",
    uploadFileMiddleware.single("image"),
    BlogController.editBlog
  );

  // 🟢 Rutas DELETE
  router.delete("/delete-servicio/:id", Servicio.deleteServicio);
  router.delete("/deleteblog/:id", BlogController.deleteBlog);

  // 🟢 PERSONAL - CRUD
  router.post(
    "/crear-personal",
    uploadFileMiddleware.single("foto"),
    PersonalController.createPersonal
  );
  router.get("/find-personal", PersonalController.getPersonal);
  router.get("/find-all-personal", PersonalController.getAllPersonal);
  router.put(
    "/update-personal/:id",
    uploadFileMiddleware.single("foto"),
    PersonalController.updatePersonal
  );
  router.delete("/delete-personal/:id", PersonalController.deletePersonal);

  // 🟢 HORARIOS - CRUD
  router.post("/crear-horario", HorariosController.createHorario);
  router.get("/find-horarios", HorariosController.getHorarios);
  router.get("/find-horarios/:tipo", HorariosController.getHorariosByTipo);
  router.put("/update-horario/:id", HorariosController.updateHorario);
  router.delete("/delete-horario/:id", HorariosController.deleteHorario);

  // 🟢 EVENTOS CALENDARIO - CRUD
  router.post(
    "/crear-evento",
    uploadFileMiddleware.single("imagen"),
    EventosController.createEvento
  );
  router.get("/find-eventos", EventosController.getEventos);
  router.get("/find-eventos/:year/:month", EventosController.getEventosByMes);
  router.get("/find-evento/:id", EventosController.getEventoById);
  router.put(
    "/update-evento/:id",
    uploadFileMiddleware.single("imagen"),
    EventosController.updateEvento
  );
  router.delete("/delete-evento/:id", EventosController.deleteEvento);

  // 🟢 GALERÍA - CRUD
  router.post(
    "/crear-galeria",
    uploadFileMiddleware.single("image"),
    GaleriaController.createGaleria
  );
  router.get("/find-galeria/:id", GaleriaController.getGaleriaById);
  router.put(
    "/update-galeria/:id",
    uploadFileMiddleware.single("image"),
    GaleriaController.updateGaleria
  );
  router.delete("/delete-galeria/:id", GaleriaController.deleteGaleria);

  app.use(router);
}

module.exports = allRoutes;
