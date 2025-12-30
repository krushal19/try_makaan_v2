import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-document-upload',
  template: `
    <div class="document-upload">
      <div class="upload-area" (click)="fileInput.click()">
        <i class="fas fa-cloud-upload-alt"></i>
        <p>Click to upload {{documentType}}</p>
        <input #fileInput type="file" (change)="onFileSelected($event)" style="display: none;">
      </div>
      
      <div class="uploaded-files" *ngIf="uploadedFiles.length > 0">
        <div class="file-item" *ngFor="let file of uploadedFiles">
          <i class="fas fa-file"></i>
          <span>{{file.name}}</span>
          <button class="btn btn-sm btn-outline-danger" (click)="removeFile(file)">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./document-upload.component.scss']
})
export class DocumentUploadComponent {
  @Input() documentType: string = 'document';
  @Input() uploadedFiles: any[] = [];
  @Output() fileUploaded = new EventEmitter<File>();
  @Output() fileRemoved = new EventEmitter<any>();

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.fileUploaded.emit(file);
    }
  }

  removeFile(file: any): void {
    this.fileRemoved.emit(file);
  }
}