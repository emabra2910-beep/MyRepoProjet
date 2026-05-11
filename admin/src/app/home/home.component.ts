import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  totalAdmin: number = 0;
  totalAdherent: number = 0;
  totalAnnonce: number = 0;
  totalCommentaire: number = 0;

  myGroup: FormGroup;

  private percentageChart?: Chart;
  private timer: any;

  constructor(private router: Router, private service: CrudService) {
    this.myGroup = new FormGroup({
      firstName: new FormControl()
    });

    Chart.register(...registerables);
  }

  ngOnInit(): void {
    // أول load
    this.loadStats();

    // تحديث كل 5 ثواني (real-time تقريبًا)
    this.timer = setInterval(() => {
      this.loadStats();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);

    // تنظيف chart (اختياري)
    if (this.percentageChart) {
      this.percentageChart.destroy();
      this.percentageChart = undefined;
    }
  }

  loadStats() {
    forkJoin({
      admins: this.service.getadmin(),
      adherents: this.service.getadherent(),
      annonces: this.service.getannonce(),
      commentaires: this.service.getcommentaire()
    }).subscribe({
      next: ({ admins, adherents, annonces, commentaires }) => {
        this.totalAdmin = admins?.length || 0;
        this.totalAdherent = adherents?.length || 0;
        this.totalAnnonce = annonces?.length || 0;
        this.totalCommentaire = commentaires?.length || 0;

        this.renderOrUpdatePercentageChart();
      },
      error: (err) => {
        console.error('Erreur loadStats:', err);
      }
    });
  }

  renderOrUpdatePercentageChart() {
    const total =
      this.totalAdmin +
      this.totalAdherent +
      this.totalAnnonce +
      this.totalCommentaire;

    const percentageAdmin = total ? (this.totalAdmin / total) * 100 : 0;
    const percentageAdherent = total ? (this.totalAdherent / total) * 100 : 0;
    const percentageAnnonce = total ? (this.totalAnnonce / total) * 100 : 0;
    const percentageCommentaire = total ? (this.totalCommentaire / total) * 100 : 0;

    // لو chart موجود → update فقط
    if (this.percentageChart) {
      this.percentageChart.data.labels = [
        'Admin',
        'Adherant',
        'Annonces',
        'Commentaires'
      ];

      this.percentageChart.data.datasets[0].data = [
        percentageAdmin,
        percentageAdherent,
        percentageAnnonce,
        percentageCommentaire
      ];

      this.percentageChart.update();
      return;
    }

    // لو موش موجود → create
    this.percentageChart = new Chart('percentageCanvas', {
      type: 'pie',
      data: {
        labels: ['Admins', 'Adherents', 'Annonces', 'Commentaires'],
        datasets: [{
          label: 'Pourcentage global',
          data: [
            percentageAdmin,
            percentageAdherent,
            percentageAnnonce,
            percentageCommentaire
          ],
          backgroundColor: [
            '#0d6efd', // Admin
            '#198754', // Adherant
            '#ffc107', // Annonces
            '#6f42c1'  // Commentaires
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Pourcentage Admins / Adherents / Annonces / Commentaires'
          },
          tooltip: {
            callbacks: { label: (ctx) => `${ctx.label}: ${Number(ctx.raw)?.toFixed(1)} %`}
            }
          }
        }
      });
    }
  }