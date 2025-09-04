import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubjectServiceService } from '../service/subject-service.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
buttonNametext? : string;
constructor(public buttonName:SubjectServiceService) {
}
ngOnInit(){
this.buttonName.GetButtonName().subscribe((Data=>{
  this.buttonNametext = Data;
}))
}
}
