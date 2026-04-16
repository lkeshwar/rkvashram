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
exports.HeroesController = void 0;
const common_1 = require("@nestjs/common");
const heroes_data_1 = require("../data/heroes.data");
let HeroesController = class HeroesController {
    getHeroes() {
        return heroes_data_1.HEROES;
    }
    getInspirations() {
        return heroes_data_1.INSPIRATIONS;
    }
    getDetail(id) {
        const details = heroes_data_1.HERO_DETAILS[id];
        if (!details)
            throw new common_1.NotFoundException('Hero not found');
        const heroBase = [...heroes_data_1.HEROES, ...heroes_data_1.INSPIRATIONS].find(h => h.id === id);
        if (!heroBase)
            throw new common_1.NotFoundException('Hero not found');
        const base = heroBase;
        if ('titleLine' in base) {
            return {
                ...base,
                title: `${base.titleLine} ${base.nameLine}`.trim(),
                subtitle: base.details,
                description: base.details,
                ...details,
            };
        }
        return { ...heroBase, ...details };
    }
};
exports.HeroesController = HeroesController;
__decorate([
    (0, common_1.Get)('heroes'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HeroesController.prototype, "getHeroes", null);
__decorate([
    (0, common_1.Get)('inspirations'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HeroesController.prototype, "getInspirations", null);
__decorate([
    (0, common_1.Get)('details/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HeroesController.prototype, "getDetail", null);
exports.HeroesController = HeroesController = __decorate([
    (0, common_1.Controller)()
], HeroesController);
//# sourceMappingURL=heroes.controller.js.map