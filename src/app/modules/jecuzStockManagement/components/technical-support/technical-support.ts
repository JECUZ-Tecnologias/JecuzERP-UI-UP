import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/laguagem.service';
import { TranslatePipe } from '../../pipes/translate-pipe';

interface Ticket {
  id: string;
  number: string;
  subject: string;
  status: string;
  priority: string;
  createdAt: string;
  lastUpdate: string;
}

interface PriorityOption {
  value: string;
  labelKey: string;
  color: string;
}

@Component({
  selector: 'app-support-tecnico',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './technical-support.html',
  styleUrls: ['./technical-support.scss']
})
export class TechnicalSupport {
  showNewTicketForm = false;

  newTicket = {
    subject: '',
    description: '',
    priority: 'medium'
  };

  priorities: PriorityOption[] = [
    { value: 'low', labelKey: 'support.priority_low', color: '#10b981' },
    { value: 'medium', labelKey: 'support.priority_medium', color: '#f59e0b' },
    { value: 'high', labelKey: 'support.priority_high', color: '#ef4444' },
    { value: 'urgent', labelKey: 'support.priority_urgent', color: '#dc2626' }
  ];

  tickets: Ticket[] = [
    {
      id: '1',
      number: 'SUP-001',
      subject: 'Erro ao gerar relat�rio de stock',
      status: 'in_progress',
      priority: 'high',
      createdAt: '2024-03-25T09:00:00',
      lastUpdate: '2024-03-26T10:30:00'
    },
    {
      id: '2',
      number: 'SUP-002',
      subject: 'D�vida sobre transfer�ncia entre armaz�ns',
      status: 'open',
      priority: 'medium',
      createdAt: '2024-03-26T14:00:00',
      lastUpdate: '2024-03-26T14:00:00'
    }
  ];

  constructor(private languageService: LanguageService) {}

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  getStatusLabel(status: string): string {
    const statusMap: any = {
      open: this.translate('support.status_open'),
      in_progress: this.translate('support.status_in_progress'),
      resolved: this.translate('support.status_resolved'),
      closed: this.translate('support.status_closed')
    };
    return statusMap[status] || status;
  }

  getStatusClass(status: string): string {
    const statusMap: any = {
      open: 'status-open',
      in_progress: 'status-progress',
      resolved: 'status-resolved',
      closed: 'status-closed'
    };
    return statusMap[status] || '';
  }

  getPriorityLabel(priority: string): string {
    const priorityItem = this.priorities.find(p => p.value === priority);
    return priorityItem ? this.translate(priorityItem.labelKey) : priority;
  }

  getPriorityColor(priority: string): string {
    const priorityItem = this.priorities.find(p => p.value === priority);
    return priorityItem ? priorityItem.color : '#6c757d';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  createTicket(): void {
    if (!this.newTicket.subject || !this.newTicket.description) {
      alert(this.translate('alerts.fill_required_fields'));
      return;
    }

    const newTicket: Ticket = {
      id: Date.now().toString(),
      number: `SUP-${String(this.tickets.length + 1).padStart(3, '0')}`,
      subject: this.newTicket.subject,
      status: 'open',
      priority: this.newTicket.priority,
      createdAt: new Date().toISOString(),
      lastUpdate: new Date().toISOString()
    };

    this.tickets.unshift(newTicket);
    this.showNewTicketForm = false;
    this.newTicket = {
      subject: '',
      description: '',
      priority: 'medium'
    };

    alert(this.translate('alerts.ticket_created'));
  }
}




