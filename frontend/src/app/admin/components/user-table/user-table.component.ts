import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-table',
  template: `
    <div class="user-table">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users">
            <td>{{user.name}}</td>
            <td>{{user.email}}</td>
            <td>{{user.role | titlecase}}</td>
            <td>
              <span class="badge" [class]="'badge-' + user.status">
                {{user.status | titlecase}}
              </span>
            </td>
            <td>
              <button class="btn btn-sm btn-primary me-2" 
                      *ngIf="user.role === 'seller' && user.status === 'pending'"
                      (click)="approveUser.emit(user.id)">
                Approve
              </button>
              <button class="btn btn-sm btn-danger" (click)="deleteUser.emit(user.id)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styleUrls: ['./user-table.component.scss']
})
export class UserTableComponent {
  @Input() users: any[] = [];
  @Output() approveUser = new EventEmitter<string>();
  @Output() deleteUser = new EventEmitter<string>();
}