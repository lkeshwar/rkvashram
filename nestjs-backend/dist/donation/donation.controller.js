"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DonationController = void 0;
const common_1 = require("@nestjs/common");
class DonationOrderDto {
    amount;
    currency;
}
class PaymentVerificationDto {
    razorpay_order_id;
    razorpay_payment_id;
    razorpay_signature;
}
let DonationController = class DonationController {
    async createOrder(body) {
        try {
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
        }
        catch {
            throw new common_1.HttpException('Razorpay is not configured', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    verifyPayment(body) {
        try {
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
        }
        catch {
            throw new common_1.HttpException('Signature verification failed', common_1.HttpStatus.BAD_REQUEST);
        }
    }
};
exports.DonationController = DonationController;
__decorate([
    (0, common_1.Post)('create-order'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [DonationOrderDto]),
    __metadata("design:returntype", Promise)
], DonationController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Post)('verify-payment'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaymentVerificationDto]),
    __metadata("design:returntype", void 0)
], DonationController.prototype, "verifyPayment", null);
exports.DonationController = DonationController = __decorate([
    (0, common_1.Controller)('donate')
], DonationController);
//# sourceMappingURL=donation.controller.js.map