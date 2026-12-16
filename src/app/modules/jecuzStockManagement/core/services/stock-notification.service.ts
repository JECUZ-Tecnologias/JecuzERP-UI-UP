import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  StockToastComponent,
  StockToastData,
} from '../components/stock-toast/stock-toast.component';

@Injectable({
  providedIn: 'root',
})
export class StockNotificationService {
  private readonly snackBar = inject(MatSnackBar, { optional: true });

  /**
   * Extrai a mensagem de erro mais descritiva a partir de qualquer formato:
   * HttpErrorResponse, ApiResponse do backend, ApiMessage[], Error ou string.
   */
  extractErrorMessage(
    errorOrMessage: any,
    fallbackMessage: string = 'Ocorreu um erro inesperado.'
  ): string {
    if (!errorOrMessage) {
      return fallbackMessage;
    }

    if (typeof errorOrMessage === 'string') {
      const trimmed = errorOrMessage.trim();
      return trimmed.length > 0 ? trimmed : fallbackMessage;
    }

    // Array de mensagens da ApiResponse stkm: messages: [{ text: "..." }]
    const apiMessages =
      errorOrMessage?.error?.messages || errorOrMessage?.messages;
    if (Array.isArray(apiMessages) && apiMessages.length > 0) {
      const texts = apiMessages
        .map((m: any) =>
          typeof m === 'string' ? m : m?.text || m?.message || ''
        )
        .filter((t: string) => t && t.trim().length > 0);
      if (texts.length > 0) {
        return texts.join(' • ');
      }
    }

    // Mensagem direta do servidor (Spring Boot / Nest / custom)
    const serverMessage =
      errorOrMessage?.error?.message ||
      errorOrMessage?.error?.detail ||
      errorOrMessage?.error?.error;
    if (typeof serverMessage === 'string' && serverMessage.trim().length > 0) {
      return serverMessage.trim();
    }

    // Mapa de validação: { campo: "mensagem" }
    const fieldErrors = errorOrMessage?.error?.errors;
    if (
      fieldErrors &&
      typeof fieldErrors === 'object' &&
      !Array.isArray(fieldErrors)
    ) {
      const msgs = Object.values(fieldErrors).filter(
        (v) => typeof v === 'string'
      );
      if (msgs.length > 0) {
        return msgs.join(' • ');
      }
    }

    // Mapeamento amigável por código de status HTTP
    if (typeof errorOrMessage?.status === 'number') {
      switch (errorOrMessage.status) {
        case 0:
          return 'Não foi possível conectar ao servidor. Verifique sua conexão ou se o serviço de estoque está ativo.';
        case 400:
          return (
            fallbackMessage || 'Dados inválidos. Verifique os campos informados.'
          );
        case 401:
          return 'Sessão expirada. Por favor, autentique-se novamente.';
        case 403:
          return 'Você não possui permissão para executar esta operação.';
        case 404:
          return 'Registro não encontrado no servidor.';
        case 409:
          return 'Conflito de dados. Já existe um registro com estas informações.';
        case 500:
        case 502:
        case 503:
          return 'Serviço temporariamente indisponível. Tente novamente em instantes.';
      }
    }

    // Mensagem de objeto Error padrão
    if (
      typeof errorOrMessage?.message === 'string' &&
      errorOrMessage.message.trim().length > 0
    ) {
      if (
        errorOrMessage.message.includes('Http failure response') &&
        fallbackMessage
      ) {
        return fallbackMessage;
      }
      return errorOrMessage.message.trim();
    }

    return fallbackMessage;
  }

  /**
   * Notificação de Sucesso (Verde vibrante com ícone de check)
   */
  success(message: string, title: string = 'Sucesso'): void {
    this.showToast({
      type: 'success',
      title,
      message,
      duration: 3500,
    });
  }

  /**
   * Notificação de Erro (Vermelho com ícone de erro e extração inteligente da causa)
   */
  error(
    errorOrMessage: any,
    fallbackMessage?: string,
    title: string = 'Erro'
  ): void {
    const message = this.extractErrorMessage(errorOrMessage, fallbackMessage);
    console.error('[StockNotification: ERROR]', {
      original: errorOrMessage,
      parsed: message,
    });

    this.showToast({
      type: 'error',
      title,
      message,
      duration: 6000,
    });
  }

  /**
   * Notificação de Aviso / Atenção (Âmbar/Laranja com ícone de aviso)
   */
  warning(message: string, title: string = 'Atenção'): void {
    this.showToast({
      type: 'warning',
      title,
      message,
      duration: 4500,
    });
  }

  /**
   * Notificação Informativa (Azul com ícone de informação)
   */
  info(message: string, title: string = 'Informação'): void {
    this.showToast({
      type: 'info',
      title,
      message,
      duration: 3500,
    });
  }

  private showToast(data: StockToastData & { duration: number }): void {
    if (this.snackBar) {
      try {
        this.snackBar.openFromComponent(StockToastComponent, {
          data: {
            type: data.type,
            title: data.title,
            message: data.message,
          },
          duration: data.duration,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['stock-toast-pane', `snackbar-${data.type}`],
        });
        return;
      } catch (err) {
        console.warn(
          '[StockNotification] Falha ao abrir componente, usando fallback simples:',
          err
        );
        this.snackBar.open(data.message, 'Fechar', {
          duration: data.duration,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: [`snackbar-${data.type}`],
        });
        return;
      }
    }

    // Fallback via DOM direto caso MatSnackBar não esteja disponível
    this.renderDomFallback(data);
  }

  private renderDomFallback(data: StockToastData & { duration: number }): void {
    try {
      if (typeof document === 'undefined') return;

      let portal = document.getElementById('stock-toast-portal');
      if (!portal) {
        portal = document.createElement('div');
        portal.id = 'stock-toast-portal';
        portal.style.position = 'fixed';
        portal.style.top = '18px';
        portal.style.right = '24px';
        portal.style.zIndex = '100000';
        portal.style.display = 'flex';
        portal.style.flexDirection = 'column';
        portal.style.gap = '10px';
        portal.style.pointerEvents = 'none';
        document.body.appendChild(portal);
      }

      const iconClass =
        data.type === 'success'
          ? 'bi-check-circle-fill'
          : data.type === 'warning'
          ? 'bi-exclamation-triangle-fill'
          : data.type === 'info'
          ? 'bi-info-circle-fill'
          : 'bi-x-circle-fill';

      const toast = document.createElement('div');
      toast.className = `stock-toast-card ${data.type}`;
      toast.style.pointerEvents = 'auto';
      toast.setAttribute('role', 'alert');

      const titleHtml = data.title
        ? `<div class="stock-toast-title">${this.escapeHtml(data.title)}</div>`
        : '';
      const messageHtml = `<div class="stock-toast-message">${this.escapeHtml(
        data.message
      )}</div>`;

      toast.innerHTML = `
        <div class="stock-toast-icon-wrap"><i class="bi ${iconClass}"></i></div>
        <div class="stock-toast-body">
          ${titleHtml}
          ${messageHtml}
        </div>
        <button type="button" class="stock-toast-close" aria-label="Fechar"><i class="bi bi-x-lg"></i></button>
      `;

      const closeBtn = toast.querySelector('.stock-toast-close');
      const remove = () => {
        toast.remove();
        if (portal && portal.children.length === 0) {
          portal.remove();
        }
      };

      closeBtn?.addEventListener('click', remove);
      setTimeout(remove, data.duration);
      portal.appendChild(toast);
    } catch {
      // Ignora erro de fallback
    }
  }

  private escapeHtml(str: string): string {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}
