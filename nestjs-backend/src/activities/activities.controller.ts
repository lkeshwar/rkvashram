import { Controller, Get } from '@nestjs/common';
import { VIVEKA_KIRANA, VIVEKANANDA_MAKKALA_KOOTA, YUVA_PARISHAD, CULTURAL_ORIENTATION } from '../data/activities.data';

@Controller()
export class ActivitiesController {
  @Get('viveka-kirana')
  getVivekaKirana() {
    return VIVEKA_KIRANA;
  }

  @Get('vivekananda-makkala-koota')
  getMakkalaKoota() {
    return VIVEKANANDA_MAKKALA_KOOTA;
  }

  @Get('yuva-parishad')
  getYuvaParishad() {
    return YUVA_PARISHAD;
  }

  @Get('cultural-orientation')
  getCulturalOrientation() {
    return CULTURAL_ORIENTATION;
  }
}
