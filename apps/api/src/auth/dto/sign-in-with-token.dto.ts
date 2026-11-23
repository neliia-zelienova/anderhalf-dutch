import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Language } from '@anderhalf/contracts/word';

export class SignInWithTokenDto {
  @IsString()
  @IsNotEmpty()
  token: string;

  @IsString()
  @IsOptional()
  timezone?: string;
  
  @IsOptional()
  @IsEnum(Language)
  language?: Language;
}
