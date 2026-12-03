import { Role } from "@prisma/client";
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsEmail,
  MaxLength,
  MinLength,
} from "class-validator";
export class CreateUserDto {
  @IsNotEmpty({ message: "Användarnamnet får inte vara tomt." })
  @IsString({ message: "Användarnamnet behöver vara en textsträng." })
  @MaxLength(64, { message: "Användarnamnet får max vara 64 tecken långt." })
  name: string;

  @IsEmail({}, { message: "Ogiltig e-postadress." })
  @MaxLength(64, { message: "E-postadressen får max vara 64 tecken lång." })
  email: string;

  @IsString({ message: "Lösenordet behöver vara en textsträng." })
  @MinLength(8, { message: "Lösenordet måste vara minst 8 tecken långt." })
  password: string;

  @IsOptional()
  @IsEnum(["Admin", "Lager", "Kontor"], {
    message: 'Ogiltig roll. Roll kan bara vara: Admin, Lager eller Kontor.',
  })
  role?: Role;
}
