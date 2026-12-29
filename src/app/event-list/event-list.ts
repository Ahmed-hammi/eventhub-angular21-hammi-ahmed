import { Component, computed, signal } from '@angular/core';
import { EventItem } from '../event.model';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
events = signal<EventItem[]>([
  {
    id: 1,
    title: 'Atelier TypeScript & Angular 21',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Campus - Salle B12',
    price: 0,
    imageUrl: 'images/angular.jpg',
    description: 'Découverte de TypeScript, des Signals et de l’architecture standalone.',
  },
  {
    id: 2,
    title: 'Conférence Systèmes Embarqués & IoT',
    category: 'Conférence',
    date: '2026-11-22',
    place: 'Amphithéâtre Principal',
    price: 0,
    imageUrl: 'images/iot.jpg',
    description: 'Retours d’expérience sur les capteurs connectés et l’optimisation basse consommation.',
  },
  {
    id: 3,
    title: 'Tournoi Futsal Inter-Clubs',
    category: 'Sport',
    date: '2026-12-05',
    place: 'Complexe Sportif Universitaire',
    price: 10,
    imageUrl: 'images/futsal.png',
    description: 'Rencontre amicale et éliminatoires entre équipes étudiantes.',
  },
  {
    id: 4,
    title: 'Atelier Git & CI/CD',
    category: 'Atelier',
    date: '2026-12-12',
    place: 'Labo Info 3',
    price: 5,
    imageUrl: 'images/gitlab.webp',
    description: 'Pratique des branches, revues de code et automatisation des tests.',
  },
  {
    id: 5,
    title: 'Rencontre Anciens Étudiants & PFE',
    category: 'Rencontre',
    date: '2027-01-18',
    place: 'Espace Coworking Campus',
    price: 0,
    imageUrl: 'images/pfe.jpg',
    description: 'Échanges autour des sujets de fin d’études, entretiens techniques et réseautage.',
  },
  {
    id: 6,
    title: 'Hackathon Data & IA',
    category: 'Compétition',
    date: '2027-02-06',
    place: 'Maison des Associations',
    price: 15,
    imageUrl: 'images/hackathon.jpg',
    description: 'Défi par équipes de 24 heures sur le nettoyage, l’analyse et la visualisation de données.',
  },
]);
favoriteIds = signal<number[]>([]);

favoritesCount = computed(() => this.favoriteIds().length);
}
