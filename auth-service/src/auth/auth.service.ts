import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from 'src/dto/login.dto';
import { RegisterDto } from 'src/dto/register.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ){}

    async register(registerDto: RegisterDto){
        const{username, email, country, password} = registerDto;

        const existingUser = await this.prisma.users.findUnique({
            where: {email},
        });

        if(existingUser){
            throw new HttpException('Email sudah terdaftar', HttpStatus.BAD_REQUEST);
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        await this.prisma.users.create({
            data: {
                username,
                user_id: crypto.randomUUID(),
                email,
                country: country || 'unknonwn',
                password: hashedPassword,
                role:'USER',
            },
        });
        return{message:'register berhasil'};
    }

    async login(loginDto: LoginDto){
        const{email, password} = loginDto;

        const user = await this.prisma.users.findUnique({
            where: {email},
        });

        if(!user){
            throw new HttpException('Email tidak ditemukan', HttpStatus.UNAUTHORIZED);
        }
        const IspasswordValid = await bcrypt.compare(password, user.password);

        if(!IspasswordValid){
            throw new HttpException('Password salah', HttpStatus.UNAUTHORIZED);
        }

        const payload = { id: user.user_id, role: user.role};
        const accessToken = this.jwtService.sign(payload);

        return{
            message: 'login berhasil',
            access_token: accessToken,
        };
    }
}
