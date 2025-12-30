import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-widget',
  template: `
    <div class="stats-widget" [class]="'widget-' + color">
      <div class="widget-icon">
        <i class="fas" [class]="icon"></i>
      </div>
      <div class="widget-content">
        <h3>{{value}}</h3>
        <p>{{label}}</p>
      </div>
    </div>
  `,
  styleUrls: ['./stats-widget.component.scss']
})
export class StatsWidgetComponent {
  @Input() icon: string = 'fa-chart-bar';
  @Input() value: string | number = '0';
  @Input() label: string = 'Statistic';
  @Input() color: string = 'primary';
}