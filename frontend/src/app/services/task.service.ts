import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { AuthService } from './auth.service';
import { tap } from 'rxjs/operators';

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:5000/api/tasks';
  
  tasks = signal<Task[]>([]);

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  fetchTasks(search?: string) {
    let params = new HttpParams();
    if (search) {
      params = params.set('search', search);
    }
    
    return this.http.get<Task[]>(this.apiUrl, { headers: this.getHeaders(), params }).pipe(
      tap(tasks => this.tasks.set(tasks))
    );
  }

  createTask(task: {title: string, description: string, status: string}) {
    return this.http.post<Task>(this.apiUrl, task, { headers: this.getHeaders() }).pipe(
      tap(newTask => {
        this.tasks.update(tasks => [newTask, ...tasks]);
      })
    );
  }

  updateTask(id: string, task: {title: string, description: string, status: string}) {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task, { headers: this.getHeaders() }).pipe(
      tap(updatedTask => {
        this.tasks.update(tasks => tasks.map(t => t._id === id ? updatedTask : t));
      })
    );
  }

  deleteTask(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() }).pipe(
      tap(() => {
        this.tasks.update(tasks => tasks.filter(t => t._id !== id));
      })
    );
  }
}
