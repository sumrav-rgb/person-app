// Import Component decorator and DatePipe from Angular
import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

// @Component decorator defines metadata for this component
@Component({
  selector: 'app-person',
  templateUrl: './person.html',
  styleUrls: ['./person.css'],
  // Import DatePipe so we can use the date pipe in the template
  imports: [DatePipe]
})

// PersonComponent class holds the data and logic for the person
export class PersonComponent {

  // person object holds all the details of a person
  person = {
    id: 1,                       // Unique ID for the person
    firstName: 'Hammad',         // First name of the person
    lastName: 'Tawfig',          // Last name of the person
    address: '123 Anderson Ave', // Street address
    city: 'Edmonton',            // City
    province: 'Alberta',         // Province
    phone: '780.699.5665',       // Phone number
    lastUpdated: new Date('February 4, 2016 10:13:00') // Last updated date
  };

}