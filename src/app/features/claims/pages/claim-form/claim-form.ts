import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClaimService } from '../../services/claims-service';

@Component({
  selector: 'app-claim-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './claim-form.html',
})
export class ClaimFormComponent implements OnInit {

  form!: FormGroup;
  id?: string;

  constructor(
    private fb: FormBuilder,
    private claimService: ClaimService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || undefined;

    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['medium', Validators.required],  // high | medium | low
      areaId: ['', Validators.required],
      subareaId: [''],
      projectId: ['', Validators.required],
    });

    if (this.id) {
      this.load(this.id);
    }
  }

  load(id: string) {
    this.claimService.getById(id).subscribe(c => this.form.patchValue(c));
  }

  save() {
    if (this.form.invalid) return;

    const payload = this.form.value;

    const req = this.id
      ? this.claimService.update(this.id, payload)
      : this.claimService.create(payload);

    req.subscribe(() => this.router.navigate(['/claims']));
  }
}
