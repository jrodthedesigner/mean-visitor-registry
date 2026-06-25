import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

export interface Visitor {
  _id: string;
  name: string;
  feedback: string;
}

@Component({
  selector: 'app-visitor-list',
  standalone: false, 
  templateUrl: './visitor-list.component.html',
  styleUrl: './visitor-list.component.css'
})
export class VisitorListComponent implements OnInit {
  visitors: Visitor[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get<Visitor[]>('/api/visitors').subscribe(data => {
      this.visitors = data;
    });
  }

  onEdit(id: string): void {
    this.router.navigate(['/edit', id]);
  }

  onDelete(id: string): void {
    this.http.delete(`/api/visitors/${id}`).subscribe(() => {
      this.visitors = this.visitors.filter(v => v._id !== id);
    });
  }
}
