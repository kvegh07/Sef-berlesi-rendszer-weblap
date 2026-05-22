import { Component, OnInit } from '@angular/core'; // Az inject-et kivettem, ha nem használod külön
import { CommonModule } from '@angular/common';
import { Berles } from '../../services/api';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-berlesek',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './berlesek.html'
})
export class BerlesekComponent implements OnInit {
  berlesek: Berles[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadBerlesek();
  }

  loadBerlesek(): void {
    this.apiService.getBerlesek().subscribe({
      next: (res: any) => {
        this.berlesek = res.data;
      },
      error: (err: any) => {
        console.error('Hiba az adatok betöltésekor', err);
      }
    });
  }

  delete(id: number): void {
    if (confirm('Biztosan törölni szeretné?')) {
      this.apiService.deleteBerles(id).subscribe({
        next: () => {
          this.loadBerlesek();
        },
        error: (err: any) => console.error('Hiba a törléskor', err)
      });
    }
  }
}