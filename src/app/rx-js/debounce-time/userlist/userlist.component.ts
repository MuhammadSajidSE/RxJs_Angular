import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserServiceService } from '../../../service/user-service.service';
import { NgFor } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-userlist',
  imports: [RouterLink, NgFor, ReactiveFormsModule],
  templateUrl: './userlist.component.html',
  styleUrl: './userlist.component.css'
})
export class UserlistComponent {

  public Users: any[] = [];
  public FilteredUsers: any[] = [];  // keep filtered copy
  searchControl = new FormControl();

  constructor(private userservice: UserServiceService) { }

  GetUserList() {
    this.userservice.getUser().subscribe({
      next: (data) => {
        this.Users = data["users"];
        this.FilteredUsers = [...this.Users];  // copy full list initially
        console.log(this.Users);
      },
      error: () => {
        console.log("Something went wrong");
      }
    });
  }

  ngOnInit() {
    this.GetUserList();
    this.searchControl.valueChanges.pipe().subscribe((data: any) => {
      this.SearchName(data);
    });
    this.searchControl.valueChanges.pipe(
      debounceTime(3000)
      , distinctUntilChanged(),
    ).subscribe(query=>{
      console.log('Search triggered:', query);
      this.SearchName(query || '');
    })
  }


  SearchName(query: any): void {
    this.FilteredUsers = this.Users.filter((user: any) =>
      user.firstName.toLowerCase().includes(query.toLowerCase())
    );
  }

}
