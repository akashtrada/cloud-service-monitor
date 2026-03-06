import cors from "cors";
import express from "express";
import {config} from "./config";
import {delayMiddleware} from "./middleware/delay.middleware";
import {randomErrorMiddleware} from "./middleware/error.middleware";
import apiRoutes from "./routes/index";

const app = express();

app.use(cors({origin: config.corsOrigin}));
app.use(express.json());
app.use("/api", delayMiddleware, randomErrorMiddleware, apiRoutes);

app.listen(config.port, () =>
{
  console.log(`Mock server running at http://localhost:${config.port}/api`);
});