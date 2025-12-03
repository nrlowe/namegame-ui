import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiResponse, ApiService } from '../app/services/ApiService';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  lastResult: ApiResponse | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(private api: ApiService) {}

  onChoose(choice: boolean): void {
    this.isLoading = true;
    this.error = null;

    this.api.gameChoiceSelection(choice).subscribe({
      next: (res) => {
        this.lastResult = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('API error', err);
        this.error = '';
        this.isLoading = false;
      }
    });
  }
}

