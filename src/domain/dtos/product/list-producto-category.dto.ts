import { ImageDto } from "../Image/image.dto";
import { ProductPackageDto, ProductPriceDto, getProductTaxPercentage } from "./sub-dto-anidados";

export class ListProductByCategoryDto {
  constructor(
     public _id: string,
        public referencia: string,
        public codigo: string,
        public detalle: string,
        public subgategory: any,
        public image: ImageDto | null,
        public precios: ProductPriceDto[],
        public packages: any[],
        public stock: number,
        public iva: number,
        public isFavorite?: boolean,
  ) {}

  static fromModel(model: any): ListProductByCategoryDto {
    return new ListProductByCategoryDto(
      model._id.toString(),
      model.reference,
      model.code,
      model.description,
      model.subCategory ?? null,
      model.image ? ImageDto.fromModel(model.image) : null,
      ProductPriceDto.fromModelArray(model.prices || []),
      model.package,
      model.platformStock || 0,
      getProductTaxPercentage(model),
      model.isFavorite || false,
    );
  }

  static fromModelArray(models: any[]): ListProductByCategoryDto[] {
    return models.map(m => this.fromModel(m));
  }
}
