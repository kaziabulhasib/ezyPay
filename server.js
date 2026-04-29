require("dotenv").config();

const express = require("express");

const cors = require("cors");

const swaggerUi= require("swagger-ui-express");

const connectDB = require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");
const port = process.env.PORT || 3000;

let swaggerDocument = {}

try {
    swaggerDocument=require("./swagger-output.json")
} catch (error) {
    console.log("Error loading Swagger document", error)
}

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();



app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.get("/", (req, res) => {
  res.send("phonepe backend server is running ......");
});

// user routes

app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`swagger Docs available at http://localhost:${port}/api-docs`);
});
