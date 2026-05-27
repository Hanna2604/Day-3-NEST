import { Component, Input } from '@angular/core';
import { Ministers } from '../ministers/ministers';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {

@Input()Minister:any;

}
