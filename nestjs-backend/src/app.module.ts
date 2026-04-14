import { Module } from '@nestjs/common';
import { HeroesModule } from './heroes/heroes.module';
import { EventsModule } from './events/events.module';
import { ActivitiesModule } from './activities/activities.module';
import { DonationModule } from './donation/donation.module';

@Module({
  imports: [HeroesModule, EventsModule, ActivitiesModule, DonationModule],
})
export class AppModule {}
