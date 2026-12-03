import { OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsOptional, IsString, MinLength } from 'class-validator';

// Lösenordet är valfritt vid uppdatering, Omittype istället för att updateuserdto ärver allt från partialtype
export class UpdateUserDto extends OmitType(CreateUserDto, [
  'password',
] as const) {
  @IsOptional()
  @IsString({ message: 'Lösenordet behöver vara en textsträng.' })
  @MinLength(8, { message: 'Lösenordet måste vara minst 8 tecken långt.' })
  password?: string;
}
