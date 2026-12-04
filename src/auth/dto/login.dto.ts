import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Ange en giltig e-post.' })
  @IsNotEmpty({ message: 'E-posten får inte vara tom.' })
  email: string;

  @IsString({ message: 'Lösenordet måste vara en textsträng.' })
  @IsNotEmpty({ message: 'Lösenordet får inte vara tomt.' })
  password: string;
}
