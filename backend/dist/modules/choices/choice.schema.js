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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChoiceSchema = exports.Choice = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let Choice = class Choice extends mongoose_2.Document {
};
exports.Choice = Choice;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Choice.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Choice.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Choice.prototype, "benefitCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 'PENDING',
        enum: ['PENDING', 'FULFILLED']
    }),
    __metadata("design:type", String)
], Choice.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ sparse: true }),
    __metadata("design:type", String)
], Choice.prototype, "idempotencyKey", void 0);
exports.Choice = Choice = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Choice);
exports.ChoiceSchema = mongoose_1.SchemaFactory.createForClass(Choice);
exports.ChoiceSchema.index({ tenantId: 1, userId: 1, benefitCode: 1 });
exports.ChoiceSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, sparse: true });
//# sourceMappingURL=choice.schema.js.map