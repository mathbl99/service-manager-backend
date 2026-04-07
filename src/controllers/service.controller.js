const prisma = require("../prisma/prismaClient");

async function createService(req, res) {
	try {
		const {
			client,
			serviceName,
			serviceDescription,
			totalValue,
			downPayment = 0,
			installmentsQty,
			date,
		} = req.body;

		const service = await prisma.service.create({
			data: {
				client,
				serviceName,
				serviceDescription,
				totalValue,
				downPayment,
				installmentsQty,
				date: new Date(date),
				installments: {
					create: generateInstallments(
						totalValue,
						installmentsQty,
						downPayment,
						date,
					),
				},
			},
			include: { installments: true },
		});

		res.status(201).json(service);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
}

async function getServices(_, res) {
	const services = await prisma.service.findMany({
		include: { installments: true },
	});

	res.status(200).json(services);
}

async function getServiceById(req, res) {
	const { id } = req.params;

	try {
		const service = await prisma.service.findUnique({
			where: { id },
			include: { installments: true },
		});

		return !service
			? res.status(404).send("Service not found!")
			: res.status(200).json(service);
	} catch (err) {
		res.status(400).json({ err: err.message });
	}
}

async function deleteServiceById(req, res) {
	const { id } = req.params;

	try {
		await prisma.service.delete({
			where: { id },
		});

		res.status(204).send();
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
}

function generateInstallments(total, qty, downPayment, startDate) {
	const value = (total - downPayment) / qty;
	const baseDate = new Date(startDate);

	return Array.from({ length: qty }).map((_, i) => ({
		installmentNumber: i + 1,
		value,
		dueDate: new Date(
			baseDate.getFullYear(),
			baseDate.getMonth(),
			baseDate.getDate() + 30 * (i + 1),
		),
	}));
}

module.exports = {
	createService,
	getServices,
	getServiceById,
	deleteServiceById,
};
