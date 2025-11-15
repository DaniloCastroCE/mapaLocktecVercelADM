const express = require("express");
const router = express.Router();
const { checkAuth, checkADM } = require("../controll/auth");
const {
  router_index,
  router_logout,
  getUser,
  router_cadastrar,
  router_list,
  dev,
  getCondominios,
  devAddAllCondominios,
  devFromArrayToText,
} = require("./getRoutes");

const { postCreate, addUser, login } = require("./postRoutes");
const { deleteCond } = require("./deleteRouters");
const { putEdit } = require("./putRoutes");

router.use((req, res, next) => {
  // Permitir apenas para o meu github
  res.set("Access-Control-Allow-Origin", "https://danilocastroce.github.io");
  res.set("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200); // Finaliza o pré-flight aqui mesmo
  }

  next();
});

/*
router.use((req, res, next) => {
  // Permitir para todos
  res.set("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  next();
});*/

router.get("/", router_index);
router.get("/cadastrar", checkAuth, router_cadastrar);
router.get("/list", checkAuth, router_list);
router.get("/dev", checkADM, dev);
router.get("/getCondominios", getCondominios);
router.get("/devAddAllCondominios", checkADM, devAddAllCondominios);
router.get("/getTextCopy", checkADM, devFromArrayToText);
router.get("/logout", checkAuth, router_logout);
router.get("/getUser", checkAuth, getUser);

router.post("/create", checkAuth, postCreate);
//router.post("/addUser", addUser)
router.post("/login", login);

router.put("/edit/:id", checkAuth, putEdit);

router.delete("/deleteId/:id", checkAuth, deleteCond);

module.exports = router;
