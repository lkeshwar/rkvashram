import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';

class DonationOrderDto {
  amount: number;
  currency?: string;
}

class PaymentVerificationDto {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

@Controller('donate')
export class DonationController {
  @Post('create-order')
  async createOrder(@Body() body: DonationOrderDto) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const Razorpay = require('razorpay');
      const client = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID ?? 'rzp_test_YourKeyIdHere',
        key_secret: process.env.RAZORPAY_KEY_SECRET ?? 'YourKeySecretHere',
      });
      const order = await client.orders.create({
        amount: body.amount * 100,
        currency: body.currency ?? 'INR',
        payment_capture: 1,
      });
      return order;
    } catch {
      throw new HttpException('Razorpay is not configured', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('verify-payment')
  verifyPayment(@Body() body: PaymentVerificationDto) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const Razorpay = require('razorpay');
      const client = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID ?? 'rzp_test_YourKeyIdHere',
        key_secret: process.env.RAZORPAY_KEY_SECRET ?? 'YourKeySecretHere',
      });
      client.utility.verifyPaymentSignature({
        razorpay_order_id: body.razorpay_order_id,
        razorpay_payment_id: body.razorpay_payment_id,
        razorpay_signature: body.razorpay_signature,
      });
      return { status: 'success', message: 'Payment verified successfully' };
    } catch {
      throw new HttpException('Signature verification failed', HttpStatus.BAD_REQUEST);
    }
  }
}
