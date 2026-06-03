import { IsNotEmpty, IsOptional, IsString, Length, isNotEmpty, length } from "class-validator";
import { IsCustomerEmail, IsStrongPasswordNoRegex } from "src/utils/custom-validators";

export class RegisterDto{
    @IsString()
    @IsNotEmpty()
    @Length(4, 40, {message: 'Username harus diantara 4 hingga 40 karakter'})
    username: string;

    @IsString()
    @IsNotEmpty()
    @IsCustomerEmail()
    email: string;

    @IsString()
    @IsOptional()
    country: string;

    @IsString()
    @IsNotEmpty()
    @Length(8, 40, {message: 'Password harus diantara 8 hingga 40 karakter'})
    @IsStrongPasswordNoRegex()
    password: string;
}