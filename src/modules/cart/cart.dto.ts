import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsISO8601,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class UpsertCartItemDto {
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsNumber()
  @Min(1)
  qty!: number;

  @IsNumber()
  @Min(0)
  price!: number;
}

export class CreateCartDto {
  @IsString()
  @IsOptional()
  shopId?: string;

  @IsString()
  @IsOptional()
  customerEmail?: string;

  @IsString()
  @IsOptional()
  customerPhone?: string;
}

export class CheckoutCartDto {
  @IsString()
  @IsNotEmpty()
  deliveryAddr!: string;

  @IsISO8601()
  deliveryAt!: string;

  @IsString()
  @IsOptional()
  userTimezone?: string;
}

export class ReorderDto {
  @IsString()
  @IsNotEmpty()
  orderId!: string;
}

