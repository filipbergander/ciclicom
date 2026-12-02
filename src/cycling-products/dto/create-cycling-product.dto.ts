import { IsString, IsInt, IsNotEmpty, Min, Max, MaxLength, IsOptional, IsNumber} from "class-validator";

export class CreateCyclingProductDto {
    // Namnet på cykelprodukten
  @IsString({ message: "Namnet behöver vara en textsträng." })
  @IsNotEmpty({ message: "Namnet får inte vara tomt." })
  @MaxLength(100, { message: "Namnet får max vara 100 tecken långt." })
  name: string;

  // Beskrivning, kan även vara null
  @IsOptional()
  @IsString({ message: "Beskrivningen behöver vara en textsträng." })
  @MaxLength(300, { message: "Beskrivningen får max vara 300 tecken lång." })
  description?: string;

  // Max antal i lager
  @IsOptional()
  @IsInt({ message: "Antalet i lager behöver vara ett heltal." })
  @Min(0, { message: "Antalet i lager kan inte vara negativt." })
  @Max(1000, { message: "Antalet i lager får max vara 1000." })
  stock?: number;

  // Priset på cykelprodukten, max 100 000
  @IsNumber(
    {maxDecimalPlaces: 2}, 
    {message: "Priset behöver vara ett tal med max 2 decimaler." },
  )
  @Min(0, { message: "Priset behöver vara positivt." })
  @Max(100_000, { message: "Priset får max vara 100 000 kr." })
  price: number;

  // Plats i lagret
  @IsString({ message: "Lagringsplatsen behöver vara en textsträng." })
  @IsNotEmpty( { message: "Lagringsplatsen får inte vara tom." })
  @MaxLength(6, { message: "Lagringsplatsen får max vara 6 tecken lång." })
  storageLocation: string;

  // Leverantörens namn, används för att skapa artikelnumret
  @IsString({ message: "Leverantörens namn behöver vara en textsträng." })
  @IsNotEmpty({ message: "Leverantörens namn får inte vara tomt." })
  @MaxLength(64, { message: "Leverantörens namn får max vara 64 tecken långt." })
  supplier: string;

  @IsOptional()
  @IsInt({ message: "Id för kategori behöver vara ett heltal." })
  categoryId?: number;
}
