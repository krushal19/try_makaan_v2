import { Component } from '@angular/core';

@Component({
  selector: 'app-public-layout',
  template: `
    <div class="public-layout">
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: ['./public-layout.component.scss']
})
export class PublicLayoutComponent {}