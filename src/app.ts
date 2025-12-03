import express, { Request, Response } from "express";
import { OrderController } from "./controllers/orderController";
import { InventoryService } from "./services/inventoryService";
import { EmailService } from "./services/emailService";
import { OrderService } from "./services/orderService";
const app = express();

app.use(express.json());

/**
 * Dependency initialization
 */
const orderService = new OrderService();
const emailService = new EmailService(orderService);
const inventoryService = new InventoryService();
const orderController = new OrderController(orderService);

/**
 * Register Listeners (subscribers)
 */
//  
orderService.on("order:created", async (orderData) => {
  inventoryService.updateInventory(orderData);
});

app.post("/orders", (req: Request, res: Response) =>
  orderController.create(req, res)
);
app.listen(4500, () =>
  console.log(`Server is listening on https://localhost:4500`)
);
