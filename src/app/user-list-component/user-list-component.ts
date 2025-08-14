import { Component, Input, OnInit } from '@angular/core';
import { Api } from '../service/api';
import { HttpClientModule } from '@angular/common/http';
import { interfaceuser } from '../interfaceuser';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-user-list-component',
  standalone: true,
  imports: [],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css',
})
export class UserListComponent implements OnInit{

  userlist: interfaceuser[] = [];

  constructor(private apiService: Api) {}

  ngOnInit(): void {
    this.extraerDatos();
  }

  extraerDatos() {
    this.apiService.getData().subscribe(res => {
      this.userlist = res.users;
      console.log(this.userlist);
    });
  }
  }
