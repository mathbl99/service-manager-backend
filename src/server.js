const express = require("express");
const cors = require("cors");

const serviceRoutes = require("./routes/service.routes");
const installmentRoutes = require("./routes/installment.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/services", serviceRoutes);
app.use("/installments", installmentRoutes);

app.listen(3000, () => {
	console.log("API running on http://localhost:3000");
});
