import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { EVENTS } from '../data/events.data';

@Controller('events')
export class EventsController {
  @Get()
  getEvents() {
    return EVENTS;
  }

  @Get(':id')
  getEvent(@Param('id') id: string) {
    const event = EVENTS.find(e => e.id === id);
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }
}
