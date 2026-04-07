const { Router } = require("express");
const {
	createService,
	getServices,
	getServiceById,
	deleteServiceById,
} = require("../controllers/service.controller");

const router = Router();

router.post("/", createService);
router.get("/", getServices);
router.get("/:id", getServiceById);
router.delete("/:id", deleteServiceById);

module.exports = router;
