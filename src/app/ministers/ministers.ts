import { Component } from '@angular/core';
import { Cards } from "../cards/cards";
import { ministerdata } from '../ministerdata';

@Component({
  selector: 'app-ministers',
  imports: [Cards],
  templateUrl: './ministers.html',
  styleUrl: './ministers.css',
})
export class Ministers {
  items=ministerdata;
}
