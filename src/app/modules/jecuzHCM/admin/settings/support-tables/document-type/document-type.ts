import { Component, OnInit } from '@angular/core';

import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DocumentTypeService } from '@core/services/document-type.service';
import { DocumentTypeModel } from '@core/models/document-type.model';

@Component({
  selector: 'app-document-type',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './document-type.html',
  styleUrls: ['./document-type.scss'],
})
export class DocumentType implements OnInit {
  documentTypes: DocumentTypeModel[] = [];
  filteredDocumentTypes: DocumentTypeModel[] = [];
  searchTerm: string = '';

  isLoading = true;
  isDeleting = false;
  showDeleteModal = false;

  itemToDeleteId!: number | string;
  itemToDeleteName: string = '';

  constructor(
    private docTypeService: DocumentTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadDocumentTypes();
  }

  loadDocumentTypes(): void {
    this.isLoading = true;
    this.docTypeService.getAll().subscribe({
      next: (data: any) => {
        let list: DocumentTypeModel[] = [];
        if (Array.isArray(data)) list = data;
        else if (data && Array.isArray(data.content)) list = data.content;
        else if (data && Array.isArray(data.data)) list = data.data;

        this.documentTypes = list;
        this.filterDocumentTypes();
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      },
    });
  }

  filterDocumentTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredDocumentTypes = [...this.documentTypes];
      return;
    }
    this.filteredDocumentTypes = this.documentTypes.filter(
      (doc) =>
        doc.name?.toLowerCase().includes(term) ||
        doc.description?.toLowerCase().includes(term),
    );
  }

  onEdit(id: number | string): void {
    this.router.navigate([`/hcm/configuracoes/document-type/editar/${id}`]);
  }

  onDelete(id: number | string, name: string): void {
    this.itemToDeleteId = id;
    this.itemToDeleteName = name;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.isDeleting = false;
  }

  confirmDelete(): void {
    this.isDeleting = true;
    this.docTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.documentTypes = this.documentTypes.filter(
          (d) => d.id !== this.itemToDeleteId,
        );
        this.filterDocumentTypes();
        this.closeDeleteModal();
      },
      error: (err) => {
        console.error(err);
        this.closeDeleteModal();
      },
    });
  }
}
