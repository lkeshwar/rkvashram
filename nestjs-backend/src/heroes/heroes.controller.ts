import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { HEROES, INSPIRATIONS, HERO_DETAILS } from '../data/heroes.data';

@Controller()
export class HeroesController {
  @Get('heroes')
  getHeroes() {
    return HEROES;
  }

  @Get('inspirations')
  getInspirations() {
    return INSPIRATIONS;
  }

  @Get('details/:id')
  getDetail(@Param('id') id: string) {
    const details = HERO_DETAILS[id];
    if (!details) throw new NotFoundException('Hero not found');

    const heroBase = [...HEROES, ...INSPIRATIONS].find(h => h.id === id);
    if (!heroBase) throw new NotFoundException('Hero not found');

    // Normalize inspiration shape
    const base: any = heroBase;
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
}
