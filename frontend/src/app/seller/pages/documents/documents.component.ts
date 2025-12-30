import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-documents',
  template: `
    <div class="documents-container">
      <div class="page-header">
        <h2><i class="fas fa-folder-open"></i> Documents</h2>
        <p>Manage your business documents and verification</p>
      </div>
      
      <div class="documents-grid">
        <div class="document-card" *ngFor="let doc of documents">
          <div class="document-icon">
            <i class="fas" [class]="doc.icon"></i>
          </div>
          <div class="document-info">
            <h4>{{doc.name}}</h4>
            <p>{{doc.description}}</p>
            <span class="status" [class]="'status-' + doc.status">{{doc.status | titlecase}}</span>
          </div>
          <div class="document-actions">
            <button class="btn btn-sm btn-primary" *ngIf="!doc.uploaded">
              <i class="fas fa-upload"></i> Upload
            </button>
            <button class="btn btn-sm btn-outline-primary" *ngIf="doc.uploaded">
              <i class="fas fa-eye"></i> View
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./documents.component.scss']
})
export class DocumentsComponent implements OnInit {
  documents = [
    {
      name: 'PAN Card',
      description: 'Personal Account Number verification',
      status: 'verified',
      uploaded: true,
      icon: 'fa-id-card'
    },
    {
      name: 'Aadhaar Card',
      description: 'Identity verification document',
      status: 'pending',
      uploaded: true,
      icon: 'fa-address-card'
    },
    {
      name: 'Property Documents',
      description: 'Property ownership papers',
      status: 'missing',
      uploaded: false,
      icon: 'fa-file-alt'
    }
  ];

  constructor() {}

  ngOnInit(): void {}
}