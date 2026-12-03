import { IsString, IsNotEmpty, MaxLength} from "class-validator";

export class CreateCategoryDto {
  @IsString({ message: "Kategorinamnet behöver vara en textsträng." })
  @IsNotEmpty({ message: "Kategorinamnet får inte vara tomt." })
  @MaxLength(64, { message: "Kategorinamnet får max vara 64 tecken långt." })
  name: string;

}
