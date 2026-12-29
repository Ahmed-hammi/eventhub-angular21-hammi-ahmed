import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import { EventList } from './event-list/event-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, EventList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('eventhub-ahmed-hammi');
}

