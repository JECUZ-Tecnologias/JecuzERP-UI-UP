import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ProductCategoryService } from '../../core/services/product-category.service';
import { ProductBrandService } from '../../core/services/product-brand.service';
import { UnitOfMeasureService } from '../../core/services/unit-of-measure.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { SupplierService } from '../../core/services/supplier.service';
import { ProductVariationTemplateService } from '../../core/services/product-variation-template.service';
import { ProductVariationValueService } from '../../core/services/product-variation-value.service';
import { ProductVariationService } from '../../core/services/product-variation.service';
import { ProductSerialService } from '../../core/services/product-serial.service';
import { ProductImageService } from '../../core/services/product-image.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { ProductModel, ProductRequest } from '../../core/models/product.model';
import { ProductCategoryModel, ProductCategoryRequest } from '../../core/models/product-category.model';
import { ProductBrandModel, ProductBrandRequest } from '../../core/models/product-brand.model';
import { UnitOfMeasureModel, UnitOfMeasureRequest } from '../../core/models/unit-of-measure.model';
import { ProductLotModel, ProductLotRequest } from '../../core/models/product-lot.model';
import { SupplierModel } from '../../core/models/supplier.model';
import {
  ProductVariationTemplateModel,
  ProductVariationTemplateRequest,
} from '../../core/models/product-variation-template.model';
import {
  ProductVariationValueModel,
  ProductVariationValueRequest,
} from '../../core/models/product-variation-value.model';
import {
  ProductVariationModel,
  ProductVariationRequest,
} from '../../core/models/product-variation.model';
import { ProductSerialModel, ProductSerialRequest } from '../../core/models/product-serial.model';
import { ProductImageModel, ProductImageRequest } from '../../core/models/product-image.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
export class Products implements OnInit, AfterViewInit {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(ProductCategoryService);
  private readonly brandService = inject(ProductBrandService);
  private readonly uomService = inject(UnitOfMeasureService);
  private readonly lotService = inject(ProductLotService);
  private readonly supplierService = inject(SupplierService);
  private readonly templateService = inject(ProductVariationTemplateService);
  private readonly valueService = inject(ProductVariationValueService);
  private readonly variationService = inject(ProductVariationService);
  private readonly serialService = inject(ProductSerialService);
  private readonly imageService = inject(ProductImageService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Tabs
  activeTab:
    | 'products'
    | 'categories'
    | 'brands'
    | 'uom'
    | 'lots'
    | 'variations'
    | 'serials'
    | 'images' = 'products';
  isLoading = false;

  // ---------------------------------------------------------------------------
  // 1. LOOKUPS & SUB-ENTIDADES
  // ---------------------------------------------------------------------------
  categories: ProductCategoryModel[] = [];
  categorySearchTerm = '';
  showCategoryModal = false;
  isEditingCategory = false;
  currentCategory: ProductCategoryRequest = { categoryName: '', parentCategoryId: null };

  brands: ProductBrandModel[] = [];
  brandSearchTerm = '';
  showBrandModal = false;
  isEditingBrand = false;
  currentBrand: ProductBrandRequest = { brandName: '' };

  unitsOfMeasure: UnitOfMeasureModel[] = [];
  uomSearchTerm = '';
  showUomModal = false;
  isEditingUom = false;
  currentUom: UnitOfMeasureRequest = { code: '', name: '', conversionFactor: 1 };

  lots: ProductLotModel[] = [];
  lotSearchTerm = '';
  lotProductFilter: number | 'all' = 'all';
  showLotModal = false;
  isEditingLot = false;
  suppliers: SupplierModel[] = [];

  // ---------------------------------------------------------------------------
  // 2. PRODUTOS PRINCIPAIS
  // ---------------------------------------------------------------------------
  products: ProductModel[] = [];
  searchTerm = '';
  categoryFilter: number | 'all' = 'all';
  brandFilter: number | 'all' = 'all';
  statusFilter = 'all';
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;

  totalProducts = 0;
  activeProducts = 0;
  controlledStockProducts = 0;
  servicesCount = 0;

  showProductModal = false;
  isEditingProduct = false;
  currentProduct: ProductRequest = this.getEmptyProduct();
  currentLot: ProductLotRequest = this.getEmptyLot();

  // ---------------------------------------------------------------------------
  // 3. VARIAÇÕES DE PRODUTO (Templates, Valores, Variações)
  // ---------------------------------------------------------------------------
  templates: ProductVariationTemplateModel[] = [];
  values: ProductVariationValueModel[] = [];
  variations: ProductVariationModel[] = [];

  variationSubTab: 'combinations' | 'templates' | 'values' = 'combinations';
  valueTemplateFilter: number | 'all' = 'all';

  showTemplateModal = false;
  isEditingTemplate = false;
  currentTemplate: ProductVariationTemplateRequest = { attributeName: '' };

  showValueModal = false;
  isEditingValue = false;
  currentValue: ProductVariationValueRequest = { templateId: 1, attributeValue: '' };

  showVariationModal = false;
  isEditingVariation = false;
  currentVariation: ProductVariationRequest = {
    parentProductId: 1,
    childProductId: 1,
    templateId: 1,
    valueId: 1,
  };

  // ---------------------------------------------------------------------------
  // 4. NÚMEROS DE SÉRIE
  // ---------------------------------------------------------------------------
  serials: ProductSerialModel[] = [];
  serialSearchTerm = '';
  showSerialModal = false;
  isEditingSerial = false;
  currentSerial: ProductSerialRequest = {
    productId: 1,
    lotId: null,
    serialNumber: '',
    isSold: false,
  };

  // ---------------------------------------------------------------------------
  // 5. IMAGENS DO PRODUTO
  // ---------------------------------------------------------------------------
  images: ProductImageModel[] = [];
  imageProductFilter: number | 'all' = 'all';
  showImageModal = false;
  isEditingImage = false;
  currentImage: ProductImageRequest = {
    productId: 1,
    imageUrl: '',
    isPrimary: false,
  };

  ngOnInit(): void {
    this.syncTabWithRoute();
    this.loadLookups();
    this.loadProducts();
    this.loadVariationsData();
    this.loadSerials();
    this.loadImages();
  }

  ngAfterViewInit(): void {
    this.removeShellGutters();
  }

  /** Só visual: anula o padding do layout para o fundo ocupar 100% da largura e altura. */
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [['top', '--pad-t'], ['right', '--pad-r'], ['bottom', '--pad-b'], ['left', '--pad-l']];
    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) { value = v; break; }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
  }

  syncTabWithRoute(): void {
    const url = (this.router.url || '').split('?')[0].split('#')[0];
    if (url.endsWith('/categories')) {
      this.activeTab = 'categories';
    } else if (url.endsWith('/brands')) {
      this.activeTab = 'brands';
    } else if (url.endsWith('/units-of-measure')) {
      this.activeTab = 'uom';
    } else if (url.endsWith('/lots')) {
      this.activeTab = 'lots';
    } else if (url.endsWith('/variations')) {
      this.activeTab = 'variations';
    } else if (url.endsWith('/serials')) {
      this.activeTab = 'serials';
    } else if (url.endsWith('/images')) {
      this.activeTab = 'images';
    } else {
      this.activeTab = 'products';
    }
  }

  // ---------------------------------------------------------------------------
  // Lookups
  // ---------------------------------------------------------------------------
  loadLookups(): void {
    this.categoryService.load({ size: 100 }).subscribe({
      next: (res) => (this.categories = res?.content || []),
    });
    this.brandService.load({ size: 100 }).subscribe({
      next: (res) => (this.brands = res?.content || []),
    });
    this.uomService.load({ size: 100 }).subscribe({
      next: (res) => (this.unitsOfMeasure = res?.content || []),
    });
    this.lotService.load({ size: 100 }).subscribe({
      next: (res) => (this.lots = res?.content || []),
    });
    this.supplierService.load({ size: 100 }).subscribe({
      next: (res) => (this.suppliers = res?.content || []),
    });
  }

  getCategoryName(id?: number | null): string {
    if (!id) return '-';
    const c = this.categories?.find((x) => x.id === id);
    return c ? c.categoryName : 'Categoria Geral';
  }

  getBrandName(id?: number | null): string {
    if (!id) return '-';
    const b = this.brands?.find((x) => x.id === id);
    return b ? b.brandName : 'Marca Geral';
  }

  getUomCode(id?: number | null): string {
    if (!id) return '-';
    const u = this.unitsOfMeasure?.find((x) => x.id === id);
    return u ? `${u.code} (${u.name})` : 'UN';
  }

  getProductName(id?: number | null): string {
    if (!id) return '-';
    const p = this.products?.find((x) => x.id === id);
    return p ? p.productName : `Produto #${id}`;
  }

  getSupplierName(id?: number | null): string {
    if (!id) return '-';
    const s = this.suppliers?.find((x) => x.id === id);
    return s ? s.supplierName : `Fornecedor #${id}`;
  }

  // ---------------------------------------------------------------------------
  // PRODUTOS CRUD
  // ---------------------------------------------------------------------------
  loadProducts(): void {
    this.isLoading = true;
    const params: Record<string, any> = {
      page: this.currentPage,
      size: this.pageSize,
    };

    if (this.searchTerm) {
      params['productName'] = this.searchTerm;
    }
    if (this.categoryFilter !== 'all') {
      params['categoryId'] = this.categoryFilter;
    }
    if (this.brandFilter !== 'all') {
      params['brandId'] = this.brandFilter;
    }
    if (this.statusFilter !== 'all') {
      params['isActive'] = this.statusFilter === 'active';
    }

    this.productService.load(params).subscribe({
      next: (res) => {
        this.products = res.content || [];
        this.totalPages = res.totalPages || 0;
        this.totalElements = res.totalElements || 0;
        this.updateProductKPIs();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.notification.error('Não foi possível carregar os produtos.');
      },
    });
  }

  updateProductKPIs(): void {
    this.totalProducts = this.totalElements || this.products.length;
    this.activeProducts = this.products.filter((p) => p.isActive).length;
    this.controlledStockProducts = this.products.filter((p) => p.stockControlEnabled).length;
    this.servicesCount = this.products.filter((p) => p.isService).length;
  }

  getEmptyProduct(): ProductRequest {
    const categoryId = this.categories?.length && this.categories[0].id ? this.categories[0].id : 1;
    const brandId = this.brands?.length && this.brands[0].id ? this.brands[0].id : 1;
    const unitOfMeasureId =
      this.unitsOfMeasure?.length && this.unitsOfMeasure[0].id ? this.unitsOfMeasure[0].id : 1;

    return {
      productName: '',
      sku: '',
      barcode: '',
      categoryId,
      brandId,
      unitOfMeasureId,
      isActive: true,
      stockControlEnabled: true,
      isService: false,
      isPerishable: false,
      warrantyDays: 0,
      serviceDurationMinutes: 0,
      requiresTechnician: false,
    };
  }

  openProductModal(p?: ProductModel): void {
    this.isEditingProduct = !!p;
    this.currentProduct = p ? { ...p } : this.getEmptyProduct();
    this.showProductModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeProductModal(): void {
    this.showProductModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveProduct(): void {
    if (!this.currentProduct.productName?.trim()) {
      this.notification.error('Por favor, informe o nome do produto.');
      return;
    }

    this.isLoading = true;
    this.productService.save(this.currentProduct).subscribe({
      next: () => {
        this.notification.success(
          this.isEditingProduct ? 'Produto atualizado com sucesso!' : 'Produto criado com sucesso!'
        );
        this.closeProductModal();
        this.loadProducts();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Não foi possível salvar o produto.');
      },
    });
  }

  deleteProduct(p: ProductModel): void {
    if (!p.id) return;
    if (confirm(`Deseja realmente excluir o produto "${p.productName}"?`)) {
      this.isLoading = true;
      this.productService.delete(p.id).subscribe({
        next: () => {
          this.notification.success('Produto excluído com sucesso!');
          this.loadProducts();
        },
        error: (err) => {
          this.isLoading = false;
          this.notification.error(err, 'Erro ao excluir produto.');
        },
      });
    }
  }

  changePage(newPage: number): void {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.currentPage = newPage;
      this.loadProducts();
    }
  }

  applyProductFilters(): void {
    this.currentPage = 0;
    this.loadProducts();
  }

  resetProductFilters(): void {
    this.searchTerm = '';
    this.categoryFilter = 'all';
    this.brandFilter = 'all';
    this.statusFilter = 'all';
    this.currentPage = 0;
    this.loadProducts();
  }

  // ---------------------------------------------------------------------------
  // CATEGORIAS CRUD
  // ---------------------------------------------------------------------------
  loadCategories(): void {
    this.categoryService.load({ size: 100 }).subscribe({
      next: (res) => (this.categories = res?.content || []),
    });
  }

  openCategoryModal(c?: ProductCategoryModel): void {
    this.isEditingCategory = !!c;
    this.currentCategory = c ? { ...c } : { categoryName: '', parentCategoryId: null };
    this.showCategoryModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeCategoryModal(): void {
    this.showCategoryModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveCategory(): void {
    if (!this.currentCategory.categoryName?.trim()) {
      this.notification.error('Informe o nome da categoria.');
      return;
    }
    this.categoryService.save(this.currentCategory).subscribe({
      next: () => {
        this.notification.success('Categoria salva com sucesso!');
        this.closeCategoryModal();
        this.loadCategories();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar categoria.'),
    });
  }

  deleteCategory(c: ProductCategoryModel): void {
    if (!c.id) return;
    if (confirm(`Excluir categoria "${c.categoryName}"?`)) {
      this.categoryService.delete(c.id).subscribe({
        next: () => {
          this.notification.success('Categoria excluída!');
          this.loadCategories();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir categoria.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // MARCAS CRUD
  // ---------------------------------------------------------------------------
  loadBrands(): void {
    this.brandService.load({ size: 100 }).subscribe({
      next: (res) => (this.brands = res?.content || []),
    });
  }

  openBrandModal(b?: ProductBrandModel): void {
    this.isEditingBrand = !!b;
    this.currentBrand = b ? { ...b } : { brandName: '' };
    this.showBrandModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeBrandModal(): void {
    this.showBrandModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveBrand(): void {
    if (!this.currentBrand.brandName?.trim()) {
      this.notification.error('Informe o nome da marca.');
      return;
    }
    this.brandService.save(this.currentBrand).subscribe({
      next: () => {
        this.notification.success('Marca salva com sucesso!');
        this.closeBrandModal();
        this.loadBrands();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar marca.'),
    });
  }

  deleteBrand(b: ProductBrandModel): void {
    if (!b.id) return;
    if (confirm(`Excluir marca "${b.brandName}"?`)) {
      this.brandService.delete(b.id).subscribe({
        next: () => {
          this.notification.success('Marca excluída!');
          this.loadBrands();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir marca.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // UNIDADES DE MEDIDA CRUD
  // ---------------------------------------------------------------------------
  loadUom(): void {
    this.uomService.load({ size: 100 }).subscribe({
      next: (res) => (this.unitsOfMeasure = res?.content || []),
    });
  }

  openUomModal(u?: UnitOfMeasureModel): void {
    this.isEditingUom = !!u;
    this.currentUom = u ? { ...u } : { code: '', name: '', conversionFactor: 1 };
    this.showUomModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeUomModal(): void {
    this.showUomModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveUom(): void {
    if (!this.currentUom.code?.trim() || !this.currentUom.name?.trim()) {
      this.notification.error('Preencha código e nome da unidade.');
      return;
    }
    this.uomService.save(this.currentUom).subscribe({
      next: () => {
        this.notification.success('Unidade salva com sucesso!');
        this.closeUomModal();
        this.loadUom();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar unidade.'),
    });
  }

  deleteUom(u: UnitOfMeasureModel): void {
    if (!u.id) return;
    if (confirm(`Excluir unidade "${u.name}"?`)) {
      this.uomService.delete(u.id).subscribe({
        next: () => {
          this.notification.success('Unidade excluída!');
          this.loadUom();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir unidade.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // LOTES CRUD
  // ---------------------------------------------------------------------------
  loadLots(): void {
    const params: Record<string, any> = { size: 100 };
    if (this.lotProductFilter !== 'all') {
      params['productId'] = this.lotProductFilter;
    }
    this.lotService.load(params).subscribe({
      next: (res) => (this.lots = res?.content || []),
    });
  }

  getEmptyLot(): ProductLotRequest {
    const productId = this.products?.length && this.products[0].id ? this.products[0].id : 1;
    const firstSupplierId =
      this.suppliers?.length && this.suppliers[0].id ? this.suppliers[0].id : undefined;
    return {
      productId,
      lotNumber: 'LOTE-' + Math.floor(1000 + Math.random() * 9000),
      manufacturingDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0],
      supplierId: firstSupplierId,
    };
  }

  openLotModal(l?: ProductLotModel): void {
    this.isEditingLot = !!l;
    this.currentLot = l ? { ...l } : this.getEmptyLot();
    this.showLotModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeLotModal(): void {
    this.showLotModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveLot(): void {
    if (!this.currentLot.lotNumber?.trim()) {
      this.notification.error('Informe o número do lote.');
      return;
    }
    this.lotService.save(this.currentLot).subscribe({
      next: () => {
        this.notification.success('Lote salvo com sucesso!');
        this.closeLotModal();
        this.loadLots();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar lote.'),
    });
  }

  deleteLot(l: ProductLotModel): void {
    if (!l.id) return;
    if (confirm(`Excluir lote "${l.lotNumber}"?`)) {
      this.lotService.delete(l.id).subscribe({
        next: () => {
          this.notification.success('Lote excluído!');
          this.loadLots();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir lote.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 5. VARIAÇÕES (Templates, Valores, Variações)
  // ---------------------------------------------------------------------------
  loadVariationsData(): void {
    this.templateService.load({ size: 100 }).subscribe({
      next: (res) => (this.templates = res.content || []),
    });
    this.valueService.load({ size: 100 }).subscribe({
      next: (res) => (this.values = res.content || []),
    });
    this.variationService.load({ size: 100 }).subscribe({
      next: (res) => (this.variations = res.content || []),
    });
  }

  // Templates
  openTemplateModal(t?: ProductVariationTemplateModel): void {
    this.isEditingTemplate = !!t;
    this.currentTemplate = t ? { ...t } : { attributeName: '' };
    this.showTemplateModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeTemplateModal(): void {
    this.showTemplateModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveTemplate(): void {
    if (!this.currentTemplate.attributeName?.trim()) {
      this.notification.error('Informe o nome do atributo.');
      return;
    }
    this.templateService.save(this.currentTemplate).subscribe({
      next: () => {
        this.notification.success('Atributo/Template salvo com sucesso!');
        this.closeTemplateModal();
        this.loadVariationsData();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar template.'),
    });
  }

  deleteTemplate(t: ProductVariationTemplateModel): void {
    if (!t.id) return;
    if (confirm(`Excluir template "${t.attributeName}"?`)) {
      this.templateService.delete(t.id).subscribe({
        next: () => {
          this.notification.success('Template excluído!');
          this.loadVariationsData();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir template.'),
      });
    }
  }

  // Valores
  openValueModal(v?: ProductVariationValueModel): void {
    this.isEditingValue = !!v;
    const firstTpl = this.templates.length > 0 && this.templates[0].id ? this.templates[0].id : 1;
    this.currentValue = v ? { ...v } : { templateId: firstTpl, attributeValue: '' };
    this.showValueModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeValueModal(): void {
    this.showValueModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveValue(): void {
    if (!this.currentValue.attributeValue?.trim()) {
      this.notification.error('Informe o valor do atributo.');
      return;
    }
    this.valueService.save(this.currentValue).subscribe({
      next: () => {
        this.notification.success('Valor salvo com sucesso!');
        this.closeValueModal();
        this.loadVariationsData();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar valor.'),
    });
  }

  deleteValue(v: ProductVariationValueModel): void {
    if (!v.id) return;
    if (confirm(`Excluir valor "${v.attributeValue}"?`)) {
      this.valueService.delete(v.id).subscribe({
        next: () => {
          this.notification.success('Valor excluído!');
          this.loadVariationsData();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir valor.'),
      });
    }
  }

  // Variações Produto Pai/Filho
  openVariationModal(vr?: ProductVariationModel): void {
    this.isEditingVariation = !!vr;
    const p1 = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    const p2 = this.products.length > 1 && this.products[1].id ? this.products[1].id : p1;
    const t1 = this.templates.length > 0 && this.templates[0].id ? this.templates[0].id : 1;
    const v1 = this.values.length > 0 && this.values[0].id ? this.values[0].id : 1;

    this.currentVariation = vr
      ? { ...vr }
      : { parentProductId: p1, childProductId: p2, templateId: t1, valueId: v1 };
    this.showVariationModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeVariationModal(): void {
    this.showVariationModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveVariation(): void {
    this.variationService.save(this.currentVariation).subscribe({
      next: () => {
        this.notification.success('Variação de produto salva com sucesso!');
        this.closeVariationModal();
        this.loadVariationsData();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar variação.'),
    });
  }

  deleteVariation(vr: ProductVariationModel): void {
    if (!vr.id) return;
    if (confirm(`Excluir variação #${vr.id}?`)) {
      this.variationService.delete(vr.id).subscribe({
        next: () => {
          this.notification.success('Variação excluída!');
          this.loadVariationsData();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir variação.'),
      });
    }
  }

  getTemplateName(id?: number | null): string {
    if (!id) return '-';
    const t = this.templates.find((x) => x.id === id);
    return t ? t.attributeName : `Template #${id}`;
  }

  getValueName(id?: number | null): string {
    if (!id) return '-';
    const v = this.values.find((x) => x.id === id);
    return v ? v.attributeValue : `Valor #${id}`;
  }

  getFilteredValues(): ProductVariationValueModel[] {
    if (this.valueTemplateFilter === 'all') {
      return this.values;
    }
    return this.values.filter((v) => v.templateId === this.valueTemplateFilter);
  }

  getValuesForTemplate(templateId?: number): ProductVariationValueModel[] {
    if (!templateId) return [];
    return this.values.filter((v) => v.templateId === templateId);
  }

  // ---------------------------------------------------------------------------
  // 6. NÚMEROS DE SÉRIE CRUD
  // ---------------------------------------------------------------------------
  loadSerials(): void {
    this.serialService.load({ size: 100 }).subscribe({
      next: (res) => (this.serials = res.content || []),
    });
  }

  openSerialModal(s?: ProductSerialModel): void {
    this.isEditingSerial = !!s;
    const p1 = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    this.currentSerial = s
      ? { ...s }
      : { productId: p1, lotId: null, serialNumber: '', isSold: false };
    this.showSerialModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeSerialModal(): void {
    this.showSerialModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveSerial(): void {
    if (!this.currentSerial.serialNumber?.trim()) {
      this.notification.error('Informe o número de série.');
      return;
    }
    this.serialService.save(this.currentSerial).subscribe({
      next: () => {
        this.notification.success('Número de série salvo com sucesso!');
        this.closeSerialModal();
        this.loadSerials();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar número de série.'),
    });
  }

  deleteSerial(s: ProductSerialModel): void {
    if (!s.id) return;
    if (confirm(`Excluir número de série "${s.serialNumber}"?`)) {
      this.serialService.delete(s.id).subscribe({
        next: () => {
          this.notification.success('Número de série excluído!');
          this.loadSerials();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir número de série.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 7. IMAGENS DO PRODUTO CRUD
  // ---------------------------------------------------------------------------
  loadImages(): void {
    const params: Record<string, any> = { size: 100 };
    if (this.imageProductFilter !== 'all') {
      params['productId'] = this.imageProductFilter;
    }
    this.imageService.load(params).subscribe({
      next: (res) => (this.images = res.content || []),
    });
  }

  openImageModal(img?: ProductImageModel): void {
    this.isEditingImage = !!img;
    const p1 = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    this.currentImage = img ? { ...img } : { productId: p1, imageUrl: '', isPrimary: false };
    this.showImageModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeImageModal(): void {
    this.showImageModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveImage(): void {
    if (!this.currentImage.imageUrl?.trim()) {
      this.notification.error('Informe a URL da imagem.');
      return;
    }
    this.imageService.save(this.currentImage).subscribe({
      next: () => {
        this.notification.success('Imagem salva com sucesso!');
        this.closeImageModal();
        this.loadImages();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar imagem.'),
    });
  }

  deleteImage(img: ProductImageModel): void {
    if (!img.id) return;
    if (confirm('Deseja excluir esta imagem?')) {
      this.imageService.delete(img.id).subscribe({
        next: () => {
          this.notification.success('Imagem excluída!');
          this.loadImages();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir imagem.'),
      });
    }
  }
}