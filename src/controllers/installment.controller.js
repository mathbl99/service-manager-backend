const prisma = require("../prisma/prismaClient");

async function markInstallmentPaid(req, res) {
	const { id } = req.params;

	try {
		const updatedInstallment = await prisma.installment.update({
			where: { id },
			data: {
				status: "PAID",
				paymentDate: new Date(),
			},
		});

		return res.json(updatedInstallment.status);
	} catch (err) {
		if (err.code === "P2025") {
			return res.status(404).json({
				error: "Installment not found",
			});
		}

		return res.status(400).json({
			error: err.message,
		});
	}
}

async function deleteInstallment(req, res) {
	const { id } = req.params;

	try {
		await prisma.installment.delete({
			where: { id },
		});

		res.status(204).send();
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
}

module.exports = {
	markInstallmentPaid,
	deleteInstallment,
};
