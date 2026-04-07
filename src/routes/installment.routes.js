const { Router } = require("express");
const {
	markInstallmentPaid,
	deleteInstallment,
} = require("../controllers/installment.controller");

const router = Router();

router.patch("/:id/pay", markInstallmentPaid);
router.delete("/:id", deleteInstallment);

module.exports = router;
