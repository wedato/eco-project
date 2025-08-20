import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgChartsModule } from 'ng2-charts';
import { IntensityService } from '../../services/intensity.service';
import { JobService } from '../../services/job.service';
import { Observable, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { CarbonIntensity } from '../../models/intensity.model';
import { MetricsSummary } from '../../models/job.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    NgChartsModule
  ],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- KPI Cards -->
      <mat-card>
        <mat-card-header>
          <mat-card-title>CO₂ Total</mat-card-title>
        </mat-card-header>
        <mat-card-content class="text-center">
          <div class="text-3xl font-bold">
            {{ ((metrics$ | async)?.totalCo2G || 0) / 1000 | number:'1.1-1' }} kg
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>CO₂ Évité</mat-card-title>
        </mat-card-header>
        <mat-card-content class="text-center">
          <div class="text-3xl font-bold text-green-600">
            {{ ((metrics$ | async)?.savedCo2G || 0) / 1000 | number:'1.1-1' }} kg
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>Jobs Verts</mat-card-title>
        </mat-card-header>
        <mat-card-content class="text-center">
          <div class="text-3xl font-bold">
            {{ (metrics$ | async)?.runs || 0 }}
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>Intensité Actuelle</mat-card-title>
        </mat-card-header>
        <mat-card-content class="text-center">
          <div class="text-3xl font-bold" [ngClass]="{
            'text-green-600': (currentIntensity$ | async)?.gPerKwh < 100,
            'text-yellow-600': (currentIntensity$ | async)?.gPerKwh >= 100 && (currentIntensity$ | async)?.gPerKwh < 200,
            'text-red-600': (currentIntensity$ | async)?.gPerKwh >= 200
          }">
            {{ (currentIntensity$ | async)?.gPerKwh || 0 }} g/kWh
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <!-- Graphiques -->
    <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Intensité Carbone (24h)</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <canvas baseChart
            [data]="intensityChartData"
            [options]="intensityChartOptions"
            type="line">
          </canvas>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>CO₂ par PR</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <canvas baseChart
            [data]="prChartData"
            [options]="prChartOptions"
            type="bar">
          </canvas>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  metrics$!: Observable<MetricsSummary>;
  currentIntensity$!: Observable<CarbonIntensity>;

  // Configuration des graphiques
  intensityChartData: any = {
    labels: [],
    datasets: [{
      label: 'gCO₂/kWh',
      data: [],
      borderColor: '#4CAF50',
      tension: 0.1
    }]
  };

  intensityChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  prChartData: any = {
    labels: [],
    datasets: [{
      label: 'CO₂ Émis (kg)',
      data: [],
      backgroundColor: '#2196F3'
    }]
  };

  prChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  constructor(
    private intensityService: IntensityService,
    private jobService: JobService
  ) {}

  ngOnInit() {
    // Rafraîchit les données toutes les minutes
    this.currentIntensity$ = timer(0, 60000).pipe(
      switchMap(() => this.intensityService.getCurrentIntensity('FR'))
    );

    this.metrics$ = timer(0, 60000).pipe(
      switchMap(() => this.jobService.getMetricsSummary('demo/repo'))
    );

    // Charge les données initiales des graphiques
    this.loadChartData();
  }

  private loadChartData() {
    // Charge les prévisions d'intensité
    this.intensityService.getForecast('FR', 24).subscribe(forecast => {
      this.intensityChartData = {
        labels: forecast.map(f => new Date(f.timestampUtc).toLocaleTimeString()),
        datasets: [{
          label: 'gCO₂/kWh',
          data: forecast.map(f => f.gPerKwh),
          borderColor: '#4CAF50',
          tension: 0.1
        }]
      };
    });

    // TODO: Charger les données CO₂ par PR
  }
}
