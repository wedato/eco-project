import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BudgetService } from '../../services/budget.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSlideToggleModule
  ],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Paramètres Généraux</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="generalForm" class="mt-4 space-y-4">
            <mat-form-field class="w-full">
              <mat-label>Zone par défaut</mat-label>
              <mat-select formControlName="defaultZone">
                <mat-option value="FR">France</mat-option>
                <mat-option value="DE">Allemagne</mat-option>
                <mat-option value="GB">Royaume-Uni</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Seuil gCO₂/kWh</mat-label>
              <input matInput type="number" formControlName="thresholdGPerKwh">
              <mat-hint>Seuil au-dessus duquel les jobs sont reportés</mat-hint>
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Délai maximum (minutes)</mat-label>
              <input matInput type="number" formControlName="maxDelayMinutes">
              <mat-hint>Temps maximum d'attente pour un meilleur créneau</mat-hint>
            </mat-form-field>

            <mat-slide-toggle formControlName="modeLightAllowed">
              Autoriser le mode light
            </mat-slide-toggle>

            <div class="flex justify-end">
              <button mat-raised-button color="primary" (click)="saveGeneralSettings()">
                Enregistrer
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>Budget CO₂ par PR</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="budgetForm" class="mt-4 space-y-4">
            <mat-form-field class="w-full">
              <mat-label>Repository</mat-label>
              <input matInput formControlName="repo" placeholder="org/repo">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Numéro de PR</mat-label>
              <input matInput type="number" formControlName="prNumber">
            </mat-form-field>

            <mat-form-field class="w-full">
              <mat-label>Budget CO₂ (grammes)</mat-label>
              <input matInput type="number" formControlName="budgetCo2G">
              <mat-hint>Budget total pour la PR</mat-hint>
            </mat-form-field>

            <div class="flex justify-end">
              <button mat-raised-button color="primary" 
                      [disabled]="!budgetForm.valid"
                      (click)="saveBudget()">
                Définir Budget
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class SettingsComponent {
  generalForm: FormGroup;
  budgetForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private budgetService: BudgetService
  ) {
    this.generalForm = this.fb.group({
      defaultZone: ['FR', Validators.required],
      thresholdGPerKwh: [200, [Validators.required, Validators.min(0)]],
      maxDelayMinutes: [60, [Validators.required, Validators.min(0)]],
      modeLightAllowed: [true]
    });

    this.budgetForm = this.fb.group({
      repo: ['', Validators.required],
      prNumber: ['', [Validators.required, Validators.min(1)]],
      budgetCo2G: ['', [Validators.required, Validators.min(0)]]
    });
  }

  saveGeneralSettings() {
    if (this.generalForm.valid) {
      // TODO: Sauvegarder les paramètres généraux
      console.log('Settings:', this.generalForm.value);
    }
  }

  saveBudget() {
    if (this.budgetForm.valid) {
      const { repo, prNumber, budgetCo2G } = this.budgetForm.value;
      this.budgetService.setBudget(repo, prNumber, budgetCo2G)
        .subscribe(() => {
          // TODO: Afficher un message de succès
          this.budgetForm.reset();
        });
    }
  }
}