import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-grid">
      <div *ngIf="tasks.length === 0" class="empty-state">
        <p>No tasks found. Create one to get started!</p>
      </div>
      
      <div *ngFor="let task of tasks" class="task-card glass-panel animate-in">
        <div class="task-header">
          <div class="status-badge" [class.completed]="task.status === 'completed'">
            {{ task.status }}
          </div>
          <div class="actions">
            <button class="icon-btn edit-btn" (click)="onEdit(task)">✎</button>
            <button class="icon-btn delete-btn" (click)="onDelete(task._id)">×</button>
          </div>
        </div>
        
        <h3 class="task-title" [class.line-through]="task.status === 'completed'">{{ task.title }}</h3>
        <p class="task-desc">{{ task.description || 'No description provided.' }}</p>
        
        <div class="task-footer">
          <span class="date">{{ task.createdAt | date:'MMM d, yyyy, h:mm a' }}</span>
          <button 
            *ngIf="task.status === 'pending'" 
            class="btn btn-primary btn-sm" 
            (click)="onToggleStatus(task)">
            Complete
          </button>
          <button 
            *ngIf="task.status === 'completed'" 
            class="btn btn-secondary btn-sm" 
            (click)="onToggleStatus(task)">
            Reopen
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 40px;
      color: var(--text-muted);
      background: var(--surface);
      border-radius: var(--radius-lg);
      border: 1px dashed var(--surface-border);
    }
    .task-card {
      padding: 20px;
      display: flex;
      flex-direction: column;
      transition: var(--transition);
    }
    .task-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-glow);
    }
    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }
    .status-badge {
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 20px;
      background: rgba(239, 68, 68, 0.2);
      color: #FCA5A5;
      text-transform: capitalize;
      font-weight: 500;
    }
    .status-badge.completed {
      background: rgba(16, 185, 129, 0.2);
      color: #6EE7B7;
    }
    .actions {
      display: flex;
      gap: 8px;
    }
    .icon-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 16px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition);
    }
    .icon-btn:hover {
      background: var(--surface-border);
      color: var(--text-main);
    }
    .delete-btn:hover {
      background: rgba(239, 68, 68, 0.2);
      color: #FCA5A5;
    }
    .task-title {
      font-size: 18px;
      margin-bottom: 8px;
    }
    .line-through {
      text-decoration: line-through;
      color: var(--text-muted);
    }
    .task-desc {
      color: var(--text-muted);
      font-size: 14px;
      margin-bottom: 20px;
      flex-grow: 1;
    }
    .task-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--surface-border);
      padding-top: 15px;
    }
    .date {
      font-size: 12px;
      color: var(--text-muted);
    }
    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
    }
    .btn-secondary {
      background: var(--surface-border);
      color: var(--text-main);
    }
    .btn-secondary:hover {
      background: #475569;
    }
  `]
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleStatus = new EventEmitter<Task>();

  onEdit(task: Task) { this.edit.emit(task); }
  onDelete(id: string) { this.delete.emit(id); }
  onToggleStatus(task: Task) { this.toggleStatus.emit(task); }
}
