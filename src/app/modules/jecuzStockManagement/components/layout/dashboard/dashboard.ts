import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, HostListener, inject } from '@angular/core';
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
export class Dashboard implements OnInit, AfterViewInit, OnDestroy {
  private readonly warehouseService = inject(WarehouseService);
  private readonly productService = inject(ProductService);
  private readonly stockLocationService = inject(StockLocationService);
  private readonly branchService = inject(BranchService);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private movementsChart?: Chart;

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
  /** Nomes das secções cujo pedido falhou (para mostrar aviso e permitir tentar de novo). */
  failed: string[] = [];

  ngOnInit(): void {
    this.initUserInfo();
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    this.removeShellGutters();
    this.initMovementsChart();
  }

  ngOnDestroy(): void {
    this.movementsChart?.destroy();
  }

  /** Primeira letra maiúscula para a saudação. */
  get displayName(): string {
    return this.userName.charAt(0).toUpperCase() + this.userName.slice(1);
  }

  get inactiveWarehouses(): number {
    return this.warehouses.length - this.activeWarehouses;
  }

  get positionsWithLot(): number {
    return this.stockLocations.filter((s) => !!s.lotId).length;
  }

  get activeProductsShown(): number {
    return this.recentProducts.filter((p) => p.isActive).length;
  }

  // Mede o padding do contentor do layout e anula-o (fundo a 100% da largura e altura)
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [
      ['top', '--pad-t'],
      ['right', '--pad-r'],
      ['bottom', '--pad-b'],
      ['left', '--pad-l'],
    ];
    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) {
          value = v;
          break;
        }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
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
    this.failed = [];
    const fail = (name: string) => {
      if (!this.failed.includes(name)) this.failed = [...this.failed, name];
    };

    // 1. Armazéns
    this.warehouseService.load({ size: 10 }).subscribe({
      next: (res) => {
        this.warehouses = res.content || [];
        this.totalWarehouses = res.totalElements || this.warehouses.length;
        this.activeWarehouses = this.warehouses.filter((w) => w.isActive).length;
      },
      error: () => fail('armazéns'),
    });

    // 2. Produtos
    this.productService.load({ size: 5 }).subscribe({
      next: (res) => {
        this.recentProducts = res.content || [];
        this.totalProducts = res.totalElements || this.recentProducts.length;
      },
      error: () => fail('produtos'),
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
        fail('stock');
        this.isLoading = false;
      },
    });

    // 4. Filiais
    this.branchService.load({ size: 50 }).subscribe({
      next: (res) => {
        this.branches = res.content || [];
      },
      error: () => fail('filiais'),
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

  /**
   * Gráfico: mesma estrutura (linha, Entradas/Saídas, Seg–Dom) — só o aspeto mudou.
   * TODO: os valores abaixo continuam fixos (como no ficheiro original); ligar ao
   * endpoint de movimentações quando existir.
   */
  initMovementsChart(): void {
    const canvas = document.getElementById('movementsChart') as HTMLCanvasElement;
    if (!canvas) return;
    this.movementsChart?.destroy();

    const ctx = canvas.getContext('2d')!;
    const gradient = (rgb: string) => {
      const g = ctx.createLinearGradient(0, 0, 0, 260);
      g.addColorStop(0, `rgba(${rgb}, 0.28)`);
      g.addColorStop(1, `rgba(${rgb}, 0.02)`);
      return g;
    };

    this.movementsChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        datasets: [
          {
            label: 'Entradas',
            data: [12, 19, 15, 25, 22, 30, 28],
            borderColor: '#22b8cf',
            backgroundColor: gradient('34, 184, 207'),
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#22b8cf',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 7,
          },
          {
            label: 'Saídas',
            data: [8, 11, 13, 18, 14, 20, 16],
            borderColor: '#0f4a7b',
            backgroundColor: gradient('15, 74, 123'),
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#0f4a7b',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: { usePointStyle: true, boxWidth: 8, color: '#5b6f87', font: { size: 12 } },
          },
          tooltip: {
            backgroundColor: '#0a3358',
            padding: 10,
            cornerRadius: 10,
            titleColor: '#8fd3f4',
            bodyColor: '#ffffff',
            usePointStyle: true,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(15, 74, 123, 0.08)' },
            border: { display: false },
            ticks: { color: '#5b6f87' },
          },
          x: { grid: { display: false }, border: { display: false }, ticks: { color: '#5b6f87' } },
        },
      },
    });
  }
}