import { Component, input } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { EventItem } from '../event.model';

@Component({
  selector: 'app-event-card',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<EventItem>();
}