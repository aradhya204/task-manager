import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TaskService, Task } from '../../services/task.service';
import { TaskListComponent } from '../task-list/task-list.component';
import { TaskModalComponent } from '../task-modal/task-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskListComponent, TaskModalComponent],
  template: `
    <div class="dashboard-layout">
      <!-- Sidebar / Header -->
      <header class="app-header glass-panel">
        <div class="brand">
          <div class="logo"></div>
          <h2>Task Manager</h2>
        </div>
        
        <div class="user-profile" *ngIf="authService.currentUser() as user">
          <div class="avatar">{{ user.name.charAt(0) }}</div>
          <div class="user-info">
            <span class="name">{{ user.name }}</span>
            <span class="email">{{ user.email }}</span>
          </div>
          <button class="btn btn-secondary btn-logout" (click)="logout()">Logout</button>
        </div>
      </header>

      <!-- Main Content -->
      <main class="main-content">
        <div class="content-header">
          <div>
            <h1>My Tasks</h1>
            <p class="subtitle">Manage your daily tasks efficiently.</p>
          </div>
          <button class="btn btn-primary" (click)="openNewTaskModal()">+ Add Task</button>
        </div>

        <!-- Search Bar -->
        <div class="search-bar glass-panel">
          <span class="search-icon">🔍</span>
          <input 
            type="text" 
            [(ngModel)]="searchQuery" 
            (ngModelChange)="onSearch()" 
            placeholder="Search tasks..." 
          />
        </div>

        <!-- Task List -->
        <app-task-list 
          [tasks]="taskService.tasks()" 
          (edit)="openEditTaskModal($event)"
          (delete)="deleteTask($event)"
          (toggleStatus)="toggleTaskStatus($event)">
        </app-task-list>
      </main>
    </div>

    <!-- Task Modal -->
    <app-task-modal
      [isOpen]="isModalOpen"
      [task]="selectedTask"
      (save)="saveTask($event)"
      (cancel)="isModalOpen = false">
    </app-task-modal>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    
    @media (min-width: 768px) {
      .dashboard-layout {
        flex-direction: row;
      }
    }

    .app-header {
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-radius: 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      border-right: none;
    }

    @media (min-width: 768px) {
      .app-header {
        width: 280px;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
        border-bottom: none;
        border-right: 1px solid rgba(255, 255, 255, 0.05);
        min-height: 100vh;
      }
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 0;
    }

    @media (min-width: 768px) {
      .brand {
        margin-bottom: 40px;
      }
    }

    .logo {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 8px;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: auto;
    }

    @media (min-width: 768px) {
      .user-profile {
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        margin-top: auto;
        padding-top: 20px;
        border-top: 1px solid rgba(255,255,255,0.1);
      }
    }

    .avatar {
      width: 40px;
      height: 40px;
      background: var(--primary);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      text-transform: uppercase;
    }

    .user-info {
      display: none;
    }

    @media (min-width: 768px) {
      .user-info {
        display: flex;
        flex-direction: column;
        margin-bottom: 15px;
      }
    }

    .user-info .name {
      font-weight: 500;
    }
    .user-info .email {
      font-size: 12px;
      color: var(--text-muted);
    }

    .btn-logout {
      padding: 6px 12px;
      font-size: 12px;
    }

    @media (min-width: 768px) {
      .btn-logout {
        width: 100%;
      }
    }

    .main-content {
      flex: 1;
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }

    @media (min-width: 768px) {
      .main-content {
        padding: 40px;
      }
    }

    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 30px;
    }

    .subtitle {
      color: var(--text-muted);
      margin-top: 5px;
    }

    .search-bar {
      display: flex;
      align-items: center;
      padding: 0 15px;
      margin-bottom: 30px;
    }

    .search-icon {
      margin-right: 10px;
      opacity: 0.5;
    }

    .search-bar input {
      background: transparent;
      border: none;
      box-shadow: none;
      padding: 15px 0;
    }

    .search-bar input:focus {
      box-shadow: none;
    }
  `]
})
export class DashboardComponent implements OnInit {
  searchQuery = '';
  searchTimeout: any;

  isModalOpen = false;
  selectedTask: Task | null = null;

  constructor(
    public authService: AuthService,
    public taskService: TaskService
  ) {}

  ngOnInit() {
    this.taskService.fetchTasks().subscribe();
  }

  logout() {
    this.authService.logout();
  }

  onSearch() {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.taskService.fetchTasks(this.searchQuery).subscribe();
    }, 300);
  }

  openNewTaskModal() {
    this.selectedTask = null;
    this.isModalOpen = true;
  }

  openEditTaskModal(task: Task) {
    this.selectedTask = task;
    this.isModalOpen = true;
  }

  saveTask(taskData: any) {
    if (this.selectedTask) {
      this.taskService.updateTask(this.selectedTask._id, taskData).subscribe(() => {
        this.isModalOpen = false;
      });
    } else {
      this.taskService.createTask(taskData).subscribe(() => {
        this.isModalOpen = false;
      });
    }
  }

  deleteTask(id: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe();
    }
  }

  toggleTaskStatus(task: Task) {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    this.taskService.updateTask(task._id, {
      title: task.title,
      description: task.description,
      status: newStatus
    }).subscribe();
  }
}
