export class EmailService {
  constructor(orderEmitter: any) {
    orderEmitter.on("order:created", async (orderData: any) => {
      this.sendEmail(orderData);
    });
  }
  sendEmail(orderData: any) {
    console.log("Sending email for order:", orderData);
  }
}
