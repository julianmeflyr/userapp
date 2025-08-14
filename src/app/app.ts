import { Api } from './service/api';
import { HttpClient } from '@angular/common/http';
import { UserListComponent } from './user-list-component/user-list-component';
import { Component, Input, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { interfaceuser } from './interfaceuser';

@Component({
  selector: 'app-root',
  imports: [UserListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App{


}
