import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { timer, Subscription } from 'rxjs';
import { PayrollAttendanceService } from '@core/services/payroll-attendance.service';
import { PayrollAttendanceTypeService } from '@core/services/payroll-attendance-type.service';
import { PayrollAttendanceModel } from '@core/models/payroll-attendance.model';
import { PayrollAttendanceTypeModel } from '@core/models/payroll-attendance-type.model';

@Component({
  selector: 'app-payroll-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './payroll-attendance.html',
  styleUrls: ['./payroll-attendance.scss'],
})
export class PayrollAttendance implements OnInit, OnDestroy {
  list: PayrollAttendanceModel[] = [];
  filteredList: PayrollAttendanceModel[] = [];
  attendanceTypes: PayrollAttendanceTypeModel[] = [];

  searchTerm: string = '';

  currentTime = new Date();
  private timerSub?: Subscription;

  isLoading: boolean = true;
  isDeleting: boolean = false;
  isRegistering: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;

  // Novas variáveis para mensagens visuais
  errorMessage: string | null = null;
  successMessage: string | null = null;

  // Limite máximo legal para Angola (8h normais + 2h extras)
  private readonly MAX_HOURS_PER_DAY = 10;

  constructor(
    private service: PayrollAttendanceService,
    private attendanceTypeService: PayrollAttendanceTypeService,
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.loadAttendanceTypes();
    // Atualiza o relógio a cada segundo
    this.timerSub = timer(0, 1000).subscribe(
      () => (this.currentTime = new Date()),
    );
  }

  ngOnDestroy(): void {
    this.timerSub?.unsubscribe();
  }

  getAttendanceTypeByCode(
    code: string,
  ): PayrollAttendanceTypeModel | undefined {
    return this.attendanceTypes.find((t) => t.code === code);
  }

  loadAttendanceTypes(): void {
    this.attendanceTypeService.getAll().subscribe({
      next: (res: any) => {
        this.attendanceTypes = Array.isArray(res)
          ? res
          : res?.data || res?.content || [];

        const presentType = this.getAttendanceTypeByCode('PRESENT');
        if (!presentType) {
          console.warn('Tipo de presença "PRESENT" não encontrado!');
        }
      },
      error: () => {
        console.error('Erro ao carregar tipos de presença.');
      },
    });
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (res: any) => {
        this.list = Array.isArray(res) ? res : res?.data || res?.content || [];
        this.filteredList = this.list;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  // Função auxiliar para converter Date em string no formato "HH:mm:ss"
  private convertToTimeString(date: Date): string {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  registerPoint(): void {
    // Limpar mensagens anteriores
    this.errorMessage = null;
    this.successMessage = null;

    // 1. Validação inicial dos tipos
    if (!this.attendanceTypes || this.attendanceTypes.length === 0) {
      this.errorMessage =
        'Carregando tipos de presença. Tente novamente em instantes.';
      return;
    }

    const attendanceType = this.getAttendanceTypeByCode('PRESENT');
    if (!attendanceType) {
      this.errorMessage = 'Tipo de presença "PRESENT" não encontrado!';
      return;
    }

    this.isRegistering = true;
    const now = new Date();
    const today = now.toISOString().split('T')[0];

    // 2. Buscar os registos do colaborador APENAS para o dia de hoje
    const todayRecords = this.list
      .filter(
        (item) => item.referenceDate && item.referenceDate.startsWith(today),
      )
      .sort(
        (a, b) =>
          new Date(a.referenceDate).getTime() -
          new Date(b.referenceDate).getTime(),
      );

    let actionMessage = '';
    let payload: any = {};

    // 3. Lógica de estados
    if (todayRecords.length === 0) {
      // CASO 1: Primeira batida do dia (ENTRADA)
      actionMessage = 'Entrada registada com sucesso!';
      payload = {
        attendanceTypeId: attendanceType.id,
        referenceDate: now.toISOString(),
        clockIn: this.convertToTimeString(now),
        observation: 'Entrada (1ª batida)',
        companyId: 1,
      };
      this.service
        .create(payload as any)
        .subscribe(this.handleCreateResponse(actionMessage));
    } else if (todayRecords.length === 1 && !todayRecords[0].clockOut) {
      // CASO 2: Segundo registo do dia (INÍCIO ALMOÇO)
      const firstRecord = todayRecords[0];
      actionMessage = 'Início do almoço registado!';
      const existingClockIn = this.formatTime(firstRecord.clockIn);
      payload = {
        id: firstRecord.id,
        clockIn: existingClockIn,
        clockOut: this.convertToTimeString(now),
        observation: 'Início do almoço (2ª batida)',
        companyId: 1,
      };
      this.service
        .update(payload.id, payload)
        .subscribe(this.handleCreateResponse(actionMessage));
    } else if (todayRecords.length === 1 && todayRecords[0].clockOut) {
      // CASO 3: Terceiro registo do dia (FIM ALMOÇO / RETORNO)
      actionMessage = 'Retorno do almoço registado!';
      payload = {
        attendanceTypeId: attendanceType.id,
        referenceDate: now.toISOString(),
        clockIn: this.convertToTimeString(now),
        observation: 'Retorno do almoço (3ª batida)',
        companyId: 1,
      };
      this.service
        .create(payload as any)
        .subscribe(this.handleCreateResponse(actionMessage));
    } else if (todayRecords.length === 2 && !todayRecords[1].clockOut) {
      // CASO 4: Quarta batida do dia (SAÍDA FINAL)
      const secondRecord = todayRecords[1];

      if (this.hasExceededMaxHours(todayRecords, now)) {
        this.isRegistering = false;
        this.errorMessage = `Aviso: O limite máximo de ${this.MAX_HOURS_PER_DAY} horas diárias (Lei Angolana) foi atingido ou ultrapassado.`;
        return;
      }

      actionMessage = 'Saída final registada com sucesso! Bom descanso.';
      const existingClockIn = this.formatTime(secondRecord.clockIn);
      payload = {
        id: secondRecord.id,
        clockIn: existingClockIn,
        clockOut: this.convertToTimeString(now),
        observation: 'Saída final (4ª batida)',
        companyId: 1,
      };
      this.service
        .update(payload.id, payload)
        .subscribe(this.handleCreateResponse(actionMessage));
    } else {
      // CASO EXTRA: Bloquear caso já tenha 4 batidas ou mais.
      this.isRegistering = false;
      this.errorMessage =
        'Você já realizou as 4 batidas obrigatórias para hoje (Entrada, Almoço, Retorno, Saída).';
    }
  }

  // Função auxiliar para verificar o limite legal de 10h (Angola)
  private hasExceededMaxHours(
    records: PayrollAttendanceModel[],
    endTime: Date,
  ): boolean {
    if (!records || records.length < 2) return false;

    let startDate: Date;
    if (typeof records[0].referenceDate === 'string') {
      startDate = new Date(records[0].referenceDate);
    } else {
      startDate = records[0].referenceDate as any as Date;
    }

    const diffMs = endTime.getTime() - startDate.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    return diffHours >= this.MAX_HOURS_PER_DAY;
  }

  // Helper para centralizar a resposta do servidor (AGORA USA MENSAGEM NA TELA)
  private handleCreateResponse(message: string) {
    return {
      next: () => {
        this.isRegistering = false;
        this.loadData();
        this.successMessage = message; // Exibe mensagem de sucesso verde
        // Limpa a mensagem de sucesso após 5 segundos
        setTimeout(() => {
          this.successMessage = null;
        }, 5000);
      },
      error: (err: any) => {
        console.error('Erro ao processar a batida:', err);
        this.isRegistering = false;
        this.errorMessage =
          'Erro ao registar a marcação. Tente novamente mais tarde.'; // Exibe mensagem de erro vermelha
      },
    };
  }

  formatTime(time: any): string {
    if (!time || time === 1073741824) return '--:--';

    if (
      typeof time === 'object' &&
      time.hour !== undefined &&
      time.minute !== undefined
    ) {
      return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
    }

    if (typeof time === 'string' && time.includes('T')) {
      const dateObj = new Date(time);
      if (!isNaN(dateObj.getTime())) {
        return dateObj.toTimeString().slice(0, 5);
      }
    }

    if (typeof time === 'string' && time.length >= 5) {
      return time.slice(0, 5);
    }

    return '--:--';
  }

  filterData(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredList = this.list.filter(
      (item) =>
        item.observation?.toLowerCase().includes(term) ||
        item.referenceDate.includes(term),
    );
  }

  onDelete(id: number | string): void {
    this.itemToDeleteId = id;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;
    this.isDeleting = true;
    this.service.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.isDeleting = false;
        this.loadData();
      },
      error: () => {
        this.isDeleting = false;
      },
    });
  }
}
