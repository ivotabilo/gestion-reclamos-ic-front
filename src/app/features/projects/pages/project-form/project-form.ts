import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ProjectService } from '../../services/projects-service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './project-form.html'
})
export class ProjectFormComponent implements OnInit {

  form!: FormGroup;
  id?: string;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || undefined;

    // ✔ AHORA el form se inicializa correctamente
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });

    if (this.id) {
      this.load(this.id);
    }
  }

  load(id: string) {
    this.projectService.getById(id).subscribe(p => this.form.patchValue(p));
  }

  save() {
    if (this.form.invalid) return;

    const payload = this.form.value;
    const req = this.id
      ? this.projectService.update(this.id, payload)
      : this.projectService.create(payload);

    req.subscribe(() => this.router.navigate(['/projects']));
  }
}
