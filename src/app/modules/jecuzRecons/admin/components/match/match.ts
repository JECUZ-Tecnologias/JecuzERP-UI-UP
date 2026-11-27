import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ContentUploadRequest,
  FileUploadResponse,
  MatchService,
} from '../services/match.service';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './match.html',
  styleUrls: ['./match.scss'],
})
export class Match implements OnInit {
  companyId = 1;

  // Ficheiros Físicos
  bankFile?: File;
  internalFile?: File;

  // Conteúdos Lógicos
  bankContent?: string;
  internalContent?: string;
  bankContentFilename?: string;
  internalContentFilename?: string;
  bankContentFormat?: string;

  // Tipo de input (file ou content)
  bankInputType: 'file' | 'content' = 'file';
  internalInputType: 'file' | 'content' = 'file';

  bankFileName = '';
  internalFileName = '';
  draggingBank = false;
  draggingInternal = false;

  uploading = false;
  uploadProgressBank = 0;
  uploadProgressInternal = 0;
  uploadSuccess = false;
  uploadError = '';

  uploadResult?: {
    bankResponse: FileUploadResponse;
    internalResponse: FileUploadResponse;
  };

  messages: { type: 'success' | 'error' | 'info'; text: string }[] = [];

  bankAcceptedFormats: string = '';
  internalAcceptedFormats: string = '';

  constructor(private matchService: MatchService) {}

  ngOnInit() {
    this.bankAcceptedFormats =
      this.matchService.getAllowedExtensions('BANK_STATEMENT');
    this.internalAcceptedFormats =
      this.matchService.getAllowedExtensions('INTERNAL');
  }

  /**
   * Upload dos dois ficheiros/conteúdos
   */
  async uploadFiles() {
    // Validar se tem ambos os tipos de input
    if (!this.hasBankInput() || !this.hasInternalInput()) {
      this.addMessage(
        'error',
        'Selecione ou insira conteúdo para ambos os ficheiros',
      );
      return;
    }

    if (!this.companyId || this.companyId <= 0) {
      this.addMessage('error', 'Por favor, informe um ID de empresa válido');
      return;
    }

    this.uploading = true;
    this.uploadProgressBank = 0;
    this.uploadProgressInternal = 0;
    this.uploadError = '';
    this.uploadSuccess = false;
    this.messages = [];
    this.uploadResult = undefined;

    try {
      // Upload do ficheiro bancário
      this.addMessage('info', 'A enviar ficheiro bancário...');
      const bankResponse = await this.uploadBankFile();

      // Upload do ficheiro interno
      this.addMessage('info', 'A enviar ficheiro interno...');
      const internalResponse = await this.uploadInternalFile();

      this.uploadResult = {
        bankResponse,
        internalResponse,
      };

      this.uploadSuccess = true;
      this.addMessage('success', ' Upload concluído com sucesso!');
      this.addMessage(
        'success',
        `Banco: ${bankResponse.filename} (ID: ${bankResponse.id})`,
      );
      this.addMessage(
        'success',
        `Interno: ${internalResponse.filename} (ID: ${internalResponse.id})`,
      );

      // Opcional: disparar match automático
      this.triggerAutomaticMatch();
    } catch (error: any) {
      console.error('Erro no upload:', error);
      this.uploadError = error.message || 'Erro ao fazer upload dos ficheiros';
      this.addMessage('error', this.uploadError);
    } finally {
      this.uploading = false;
    }
  }

  /**
   * Upload do ficheiro bancário (físico ou lógico)
   */
  private async uploadBankFile(): Promise<FileUploadResponse> {
    return new Promise((resolve, reject) => {
      if (this.bankInputType === 'file' && this.bankFile) {
        this.matchService
          .uploadPhysicalFile(this.bankFile, this.companyId, 'BANK_STATEMENT')
          .subscribe({
            next: (response) => resolve(response),
            error: (error: HttpErrorResponse) =>
              reject(new Error(this.matchService.extractErrorMessage(error))),
          });
      } else if (this.bankInputType === 'content' && this.bankContent) {
        const request: ContentUploadRequest = {
          fileContent: this.bankContent,
          filename: this.bankContentFilename,
          companyId: this.companyId,
          fileRole: 'BANK_STATEMENT',
          sourceSystem: 'MATCH_COMPONENT',
          fileFormat: this.bankContentFormat,
        };

        this.matchService.uploadLogicalContent(request).subscribe({
          next: (response) => resolve(response),
          error: (error: HttpErrorResponse) =>
            reject(new Error(this.matchService.extractErrorMessage(error))),
        });
      } else {
        reject(new Error('Nenhum conteúdo bancário válido'));
      }
    });
  }

  /**
   * Upload do ficheiro interno (físico ou lógico)
   */
  private async uploadInternalFile(): Promise<FileUploadResponse> {
    return new Promise((resolve, reject) => {
      if (this.internalInputType === 'file' && this.internalFile) {
        this.matchService
          .uploadPhysicalFile(this.internalFile, this.companyId, 'INTERNAL')
          .subscribe({
            next: (response) => resolve(response),
            error: (error: HttpErrorResponse) =>
              reject(new Error(this.matchService.extractErrorMessage(error))),
          });
      } else if (this.internalInputType === 'content' && this.internalContent) {
        const request: ContentUploadRequest = {
          fileContent: this.internalContent,
          filename: this.internalContentFilename,
          companyId: this.companyId,
          fileRole: 'INTERNAL',
          sourceSystem: 'MATCH_COMPONENT',
        };

        this.matchService.uploadLogicalContent(request).subscribe({
          next: (response) => resolve(response),
          error: (error: HttpErrorResponse) =>
            reject(new Error(this.matchService.extractErrorMessage(error))),
        });
      } else {
        reject(new Error('Nenhum conteúdo interno válido'));
      }
    });
  }

  /**
   * Disparar match automático após upload
   */
  private triggerAutomaticMatch(): void {
    this.matchService.triggerAutomaticMatch(this.companyId).subscribe({
      next: (response) => {
        this.addMessage('success', ' Match automático iniciado');
        console.log('Match response:', response);
      },
      error: (error) => {
        console.error('Erro no match automático:', error);
        // Não mostrar erro ao usuário, apenas log
      },
    });
  }

  /**
   * Verifica se tem input bancário válido
   */
  private hasBankInput(): boolean {
    if (this.bankInputType === 'file') {
      return !!this.bankFile;
    } else {
      return !!this.bankContent && this.bankContent.trim().length > 0;
    }
  }

  /**
   * Verifica se tem input interno válido
   */
  private hasInternalInput(): boolean {
    if (this.internalInputType === 'file') {
      return !!this.internalFile;
    } else {
      return !!this.internalContent && this.internalContent.trim().length > 0;
    }
  }

  canUpload(): boolean {
    return (
      this.hasBankInput() &&
      this.hasInternalInput() &&
      !this.uploading &&
      this.companyId > 0
    );
  }

  onFileSelected(event: any, target: 'bank' | 'internal') {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileRole = target === 'bank' ? 'BANK_STATEMENT' : 'INTERNAL';

    if (!this.matchService.validateFileExtension(file.name, fileRole)) {
      const ext = this.getFileExtension(file.name);
      const allowed =
        fileRole === 'INTERNAL'
          ? 'CSV, XLS, XLSX'
          : 'CSV, XLS, XLSX, XML, MT940, TXT, PDF';
      this.addMessage(
        'error',
        `Formato .${ext} não suportado. Permitidos: ${allowed}`,
      );
      return;
    }

    if (target === 'bank') {
      this.bankFile = file;
      this.bankFileName = file.name;
    } else {
      this.internalFile = file;
      this.internalFileName = file.name;
    }

    this.uploadResult = undefined;
    this.uploadSuccess = false;
    this.messages = [];
  }

  onDragOver(ev: DragEvent, target: 'bank' | 'internal') {
    ev.preventDefault();
    if (target === 'bank') this.draggingBank = true;
    else this.draggingInternal = true;
  }

  onDragLeave(ev: DragEvent, target: 'bank' | 'internal') {
    ev.preventDefault();
    if (target === 'bank') this.draggingBank = false;
    else this.draggingInternal = false;
  }

  onDrop(ev: DragEvent, target: 'bank' | 'internal') {
    ev.preventDefault();
    if (target === 'bank') this.draggingBank = false;
    else this.draggingInternal = false;

    const file = ev.dataTransfer?.files?.[0];
    if (file) {
      const fakeEvent = { target: { files: [file] } };
      this.onFileSelected(fakeEvent, target);
    }
  }

  removeFile(target: 'bank' | 'internal') {
    if (target === 'bank') {
      this.bankFile = undefined;
      this.bankFileName = '';
      this.bankContent = undefined;
      this.bankContentFilename = undefined;
      this.bankContentFormat = undefined;
      this.uploadProgressBank = 0;
    } else {
      this.internalFile = undefined;
      this.internalFileName = '';
      this.internalContent = undefined;
      this.internalContentFilename = undefined;
      this.uploadProgressInternal = 0;
    }

    this.uploadResult = undefined;
    this.uploadSuccess = false;
    this.messages = [];
  }

  clearBankContent() {
    this.bankContent = undefined;
    this.bankContentFilename = undefined;
    this.bankContentFormat = undefined;
  }

  clearInternalContent() {
    this.internalContent = undefined;
    this.internalContentFilename = undefined;
  }

  // ========== UTILITÁRIOS ==========

  private getFileExtension(filename: string): string {
    const parts = filename.split('.');
    return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
  }

  private addMessage(type: 'success' | 'error' | 'info', text: string) {
    this.messages.push({ type, text });

    if (type === 'success') {
      setTimeout(() => {
        const index = this.messages.findIndex((m) => m.text === text);
        if (index > -1) this.messages.splice(index, 1);
      }, 5000);
    }
  }

  clearAll() {
    this.bankFile = undefined;
    this.internalFile = undefined;
    this.bankContent = undefined;
    this.internalContent = undefined;
    this.bankContentFilename = undefined;
    this.internalContentFilename = undefined;
    this.bankContentFormat = undefined;
    this.bankFileName = '';
    this.internalFileName = '';
    this.uploadProgressBank = 0;
    this.uploadProgressInternal = 0;
    this.uploadResult = undefined;
    this.uploadSuccess = false;
    this.uploadError = '';
    this.messages = [];

    this.bankInputType = 'file';
    this.internalInputType = 'file';
  }

  formatFileSize(bytes?: number): string {
    return this.matchService.formatFileSize(bytes);
  }
}
