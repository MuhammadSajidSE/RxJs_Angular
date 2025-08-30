import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { interval, map, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {

}
