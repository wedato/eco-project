import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { JobService } from '../../services/job.service';
import { JobExecution } from '../../models/job.model';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Historique des Jobs</h1>
      <button mat-raised-button color="primary" (click)="exportCsv()">
        <mat-icon>download</mat-icon>
        Exporter CSV
      </button>
    </div>

    <mat-form-field class="w-full">
      <mat-label>Filtrer</mat-label>
      <input matInput (keyup)="applyFilter($event)" placeholder="Ex. demo/repo" #input>
    </mat-form-field>

    <div class="mat-elevation-z8">
      <table mat-table [dataSource]="dataSource" matSort>
        <!-- Repo Column -->
        <ng-container matColumnDef="repo">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Repo </th>
          <td mat-cell *matCellDef="let row"> {{row.repo}} </td>
        </ng-container>

        <!-- PR Column -->
        <ng-container matColumnDef="prNumber">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> PR </th>
          <td mat-cell *matCellDef="let row"> {{row.prNumber || '-'}} </td>
        </ng-container>

        <!-- Workflow Column -->
        <ng-container matColumnDef="workflow">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Workflow </th>
          <td mat-cell *matCellDef="let row"> {{row.workflow}} </td>
        </ng-container>

        <!-- Status Column -->
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Statut </th>
          <td mat-cell *matCellDef="let row">
            <mat-chip [color]="getStatusColor(row.status)" selected>
              {{row.status}}
            </mat-chip>
          </td>
        </ng-container>

        <!-- Mode Column -->
        <ng-container matColumnDef="mode">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Mode </th>
          <td mat-cell *matCellDef="let row">
            <mat-chip color="primary" selected>{{row.mode}}</mat-chip>
          </td>
        </ng-container>

        <!-- CO2 Column -->
        <ng-container matColumnDef="co2">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> CO₂ </th>
          <td mat-cell *matCellDef="let row">
            <div class="flex items-center">
              <span>{{row.co2EmittedG}}g</span>
              <span *ngIf="row.co2SavedG > 0" class="ml-2 text-green-600">
                (-{{row.co2SavedG}}g)
              </span>
            </div>
          </td>
        </ng-container>

        <!-- Date Column -->
        <ng-container matColumnDef="startedAt">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Date </th>
          <td mat-cell *matCellDef="let row">
            {{row.startedAt | date:'short'}}
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

        <!-- Row shown when there is no matching data. -->
        <tr class="mat-row" *matNoDataRow>
          <td class="mat-cell" colspan="7">Aucun job ne correspond au filtre "{{input.value}}"</td>
        </tr>
      </table>

      <mat-paginator [pageSizeOptions]="[10, 25, 50, 100]" aria-label="Select page"></mat-paginator>
    </div>
  `
})
export class JobsComponent implements OnInit {
  displayedColumns: string[] = ['repo', 'prNumber', 'workflow', 'status', 'mode', 'co2', 'startedAt'];
  dataSource: any; // MatTableDataSource<JobExecution>;

  constructor(private jobService: JobService) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.getJobExecutions('demo/repo').subscribe(jobs => {
      this.dataSource = jobs;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'success': return 'primary';
      case 'failed': return 'warn';
      case 'running': return 'accent';
      default: return 'default';
    }
  }

  exportCsv() {
    // TODO: Implémenter l'export CSV
  }
}
