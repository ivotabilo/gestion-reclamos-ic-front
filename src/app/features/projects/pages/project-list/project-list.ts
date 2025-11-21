import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProjectService } from '../../services/projects-service';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-list.html'
})
export class ProjectListComponent implements OnInit {
  projects: any[] = [];
  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.projectService.getAll().subscribe(data => this.projects = data);
  }
}
