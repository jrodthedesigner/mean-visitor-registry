import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-visitor-form',
  standalone: false,
  templateUrl: './visitor-form.component.html',
})
export class VisitorFormComponent implements OnInit {
  name = '';
  feedback = '';
  isEdit = false;
  visitorId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.visitorId = this.route.snapshot.paramMap.get('id');
    if (this.visitorId) {
      this.isEdit = true;
      this.http.get<any>(`/api/visitors/${this.visitorId}`).subscribe(visitor => {
        this.name = visitor.name;
        this.feedback = visitor.feedback;
      });
    }
  }

  onSubmit(): void {
    const visitor = { name: this.name, feedback: this.feedback };

    if (this.isEdit && this.visitorId) {
      this.http.put(`/api/visitors/${this.visitorId}`, visitor).subscribe(() => {
        this.router.navigate(['/visitors']);
      });
    } else {
      this.http.post('/api/visitors', visitor).subscribe(() => {
        this.router.navigate(['/visitors']);
      });
    }
  }
}
