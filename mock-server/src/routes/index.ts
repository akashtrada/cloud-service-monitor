import {Router} from "express";
import servicesRoutes from "./services.routes";
import incidentsRoutes from "./incidents.routes";

const router = Router();

router.use("/services", servicesRoutes);
router.use("/incidents", incidentsRoutes);

export default router;