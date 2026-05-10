// Import Component decorator from Angular core
import { Component } from '@angular/core';

// Import PersonComponent so we can use it in this template
import { PersonComponent } from './person/person';

// @Component decorator defines metadata for the root app component
@Component({
  selector: 'app-root',
  // Add PersonComponent to imports so app.html can use app-person tag
  imports: [PersonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

// Main App class
export class App {
  title = 'person-app';
}