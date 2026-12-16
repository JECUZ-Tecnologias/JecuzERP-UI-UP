import { Component, OnInit, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Chart from 'chart.js/auto';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { ProductService } from '../../../core/services/product.service';
import { StockLocationService } from '../../../core/services/stock-location.service';
import { BranchService } from '../../../core/services/branch.service';
import { TokenStorageService } from '../../../../../core/services/token-storage.service';
import { WarehouseModel } from '../../../core/models/warehouse.model';
import { ProductModel } from '../../../core/models/product.model';
import { StockLocationModel } from '../../../core/models/stock-location.model';
import { BranchModel } from '../../../core/models/branch.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit, AfterViewInit {
  private readonly warehouseService = inject(WarehouseService);
  private readonly productService = inject(ProductService);
  private readonly stockLocationService = inject(StockLocationService);
  private readonly branchService = inject(BranchService);
  private readonly tokenStorage = inject(TokenStorageService);

  // User
  userName = 'Utilizador';
  todayFormatted = '';

  // Indicadores principais
  totalWarehouses = 0;
  activeWarehouses = 0;
  totalProducts = 0;
  totalStockUnits = 0;
  totalAllocations = 0;

  // Listas de dados do sistema
  warehouses: WarehouseModel[] = [];
  branches: BranchModel[] = [];
  recentProducts: ProductModel[] = [];
  stockLocations: StockLocationModel[] = [];

  isLoading = true;

  ngOnInit(): void {
    this.initUserInfo();
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    this.initMovementsChart();
  }

  private initUserInfo(): void {
    const email = this.tokenStorage.userEmail;
    if (email) {
      this.userName = email.split('@')[0];
    }
    const now = new Date();
    this.todayFormatted = now.toLocaleDateString('pt-PT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  loadDashboardData(): void {
    this.isLoading = true;

    // 1. Armazéns
    this.warehouseService.load({ size: 10 }).subscribe({
      next: (res) => {
        this.warehouses = res.content || [];
        this.totalWarehouses = res.totalElements || this.warehouses.length;
        this.activeWarehouses = this.warehouses.filter((w) => w.isActive).length;
      },
      error: () => {},
    });

    // 2. Produtos
    this.productService.load({ size: 5 }).subscribe({
      next: (res) => {
        this.recentProducts = res.content || [];
        this.totalProducts = res.totalElements || this.recentProducts.length;
      },
      error: () => {},
    });

    // 3. Stock e Alocações
    this.stockLocationService.load({ size: 10 }).subscribe({
      next: (res) => {
        this.stockLocations = res.content || [];
        this.totalAllocations = res.totalElements || this.stockLocations.length;
        this.totalStockUnits = this.stockLocations.reduce((sum, s) => sum + (Number(s.quantity) || 0), 0);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });

    // 4. Filiais
    this.branchService.load({ size: 50 }).subscribe({
      next: (res) => {
        this.branches = res.content || [];
      },
      error: () => {},
    });
  }

  getBranchName(id?: number): string {
    if (!id) return 'Filial Principal';
    const b = this.branches.find((x) => x.id === id);
    return b ? b.branchName : 'Filial Principal';
  }

  getProductName(id?: number): string {
    if (!id) return 'Produto';
    const p = this.recentProducts.find((x) => x.id === id);
    return p ? p.productName : 'Produto em Stock';
  }

  initMovementsChart(): void {
    const canvas = document.getElementById('movementsChart') as HTMLCanvasElement;
    if (!canvas) return;

    new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        datasets: [
          {
            label: 'Entradas',
            data: [12, 19, 15, 25, 22, 30, 28],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#ffffff',
            pointRadius: 4,
            pointHoverRadius: 6,
          },
          {
            label: 'Saídas',
            data: [8, 11, 13, 18, 14, 20, 16],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#ef4444',
            pointBorderColor: '#ffffff',
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true } },
        },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
          x: { grid: { display: false } },
        },
      },
    });
  }
}
