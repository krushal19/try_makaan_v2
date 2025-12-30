import { Component } from '@angular/core';

@Component({
  selector: 'app-user-password',
  template: `
    <div class="user-password">
      <h2>User Password Management</h2>
      <p>Reset user passwords and manage authentication</p>
      
      <div class="password-form">
        <div class="form-group">
          <label>Select User</label>
          <select class="form-control">
            <option>Select a user...</option>
            <option>John Doe (Customer)</option>
            <option>Jane Smith (Seller)</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>New Password</label>
          <input type="password" class="form-control" placeholder="Enter new password">
        </div>
        
        <button class="btn btn-primary">Reset Password</button>
      </div>
    </div>
  `,
  styleUrls: ['./user-password.component.scss']
})
export class UserPasswordComponent {}