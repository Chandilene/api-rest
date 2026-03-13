import { Router } from "express";
import { myMiddleware } from "../middlewares/my-middleware";
import { ProductsController } from "../controllers/ProductsController";

const productsRoutes = Router();
const productsController = new ProductsController();

productsRoutes.get("/", productsController.index);

//middleware local, para uma rota especifica
productsRoutes.post("/", myMiddleware, productsController.create);

export { productsRoutes };
