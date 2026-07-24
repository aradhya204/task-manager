import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../services/task.service';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="overlay animate-in" *ngIf="isOpen">
      <div class="modal glass-panel">
        <div class="modal-header">
          <h3>{{ task ? 'Edit Task' : 'New Task' }}</h3>
          <button class="close-btn" (click)="close()">×</button>
        </div>
        
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Title</label>
            <input type="text" [(ngModel)]="title" name="title" required placeholder="What needs to be done?" />
          </div>
          
          <div class="form-group">
            <label>Description</label>
            <textarea [(ngModel)]="description" name="description" rows="4" placeholder="Add some details..."></textarea>
          </div>
          
          <div class="form-group" *ngIf="task">
            <label>Status</label>
            <select [(ngModel)]="status" name="status">
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close()">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="!title">Save Task</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .modal {
      width: 100%;
      max-width: 500px;
      padding: 30px;
    }
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .modal-header h3 {
      font-size: 20px;
      margin: 0;
    }
    .close-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      font-size: 24px;
      cursor: pointer;
      transition: var(--transition);
    }
    .close-btn:hover {
      color: var(--text-main);
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      color: var(--text-muted);
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 30px;
    }
    .btn-secondary {
      background: transparent;
      border: 1px solid var(--surface-border);
      color: var(--text-main);
    }
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.05);
    }
  `]
})
export class TaskModalComponent {
  @Input() isOpen = false;
  @Input() set task(val: Task | null) {
    this._task = val;
    if (val) {
      this.title = val.title;
      this.description = val.description;
      this.status = val.status;
    } else {
      this.title = '';
      this.description = '';
      this.status = 'pending';
    }
  }
  
  get task() { return this._task; }
  private _task: Task | null = null;

  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  description = '';
  status = 'pending';

  onSubmit() {
    if (!this.title) return;
    this.save.emit({
      title: this.title,
      description: this.description,
      status: this.status
    });
  }

  close() {
    this.cancel.emit();
  }
}
