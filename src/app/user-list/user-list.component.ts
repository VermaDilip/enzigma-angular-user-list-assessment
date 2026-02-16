import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2 class="title">User Directory</h2>

      <div *ngIf="isLoading" class="loading">
        Loading users...
      </div>

      <div *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </div>

      <div *ngIf="!isLoading && users.length > 0" class="card-list">
        <div class="card" *ngFor="let user of users">
          <div class="avatar">
            {{ user.name.charAt(0) }}
          </div>
          <div class="user-info">
            <h3>{{ user.name }}</h3>
            <p>{{ user.email }}</p>
          </div>
        </div>
      </div>

      <div *ngIf="!isLoading && users.length === 0 && !errorMessage" class="empty">
        No users found.
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
      font-family: Arial, sans-serif;
    }

    .title {
      text-align: center;
      margin-bottom: 30px;
      font-size: 28px;
      font-weight: 600;
      color: #2c3e50;
    }

    .loading {
      text-align: center;
      font-size: 16px;
      color: #555;
    }

    .error {
      text-align: center;
      color: #e74c3c;
      font-weight: 500;
      margin-bottom: 20px;
    }

    .empty {
      text-align: center;
      color: #777;
    }

    .card-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
    }

    .card {
      display: flex;
      align-items: center;
      background: #ffffff;
      padding: 15px;
      border-radius: 10px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
    }

    .avatar {
      width: 45px;
      height: 45px;
      background: #3498db;
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 18px;
      margin-right: 15px;
    }

    .user-info h3 {
      margin: 0;
      font-size: 16px;
      color: #2c3e50;
    }

    .user-info p {
      margin: 3px 0 0;
      font-size: 14px;
      color: #7f8c8d;
    }
  `]
})

export class UserListComponent implements OnInit {

  users: User[] = [];
  errorMessage: string | null = null;
  isLoading: boolean = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .pipe(
        catchError(error => {
          this.errorMessage = 'Failed to load users. Please try again.';
          console.error('API Error:', error);
          return of([]);
        }),
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe((data: User[]) => {
        this.users = data;
      });
  }
}
