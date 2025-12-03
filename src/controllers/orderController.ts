import { Request, Response } from "express";

export class OrderController {
  private orderService: any;
  constructor(orderService: any) {
    this.orderService = orderService;
  }
  create(req: Request, res: Response) {
    const order = this.orderService.createOrder(req.body);
    return res.json(order);
  }
}
