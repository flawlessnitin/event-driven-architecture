import { EventEmitter} from "node:events";
export class OrderService extends EventEmitter  {
  // constructor(emailService, inventoryService) {
  //   this.emailService = emailService;
  //   this.inventoryService = inventoryService;  
  // }
  createOrder(orderData: any) {
    // create order logic

    // if success
    this.emit("order:created", orderData);
    // this.emailservice.sendEmail();
    // this.inventoryService.updateInventory(orderData);

    return {id: Date.now().toString(), ...orderData }
  }
}
