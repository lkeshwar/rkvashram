declare class DonationOrderDto {
    amount: number;
    currency?: string;
}
declare class PaymentVerificationDto {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}
export declare class DonationController {
    createOrder(body: DonationOrderDto): Promise<any>;
    verifyPayment(body: PaymentVerificationDto): {
        status: string;
        message: string;
    };
}
export {};
