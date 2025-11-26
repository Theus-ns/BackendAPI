import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { CreateUserDTO } from '../dtos/create-user-dto';
import { UsersService } from '../users/users.service';
@Injectable()

export class AuthService {
    constructor(private jwt: JwtService,
        private userService: UsersService) { }
    
    //
        async login(email: string, password: string) {
        const user = await this.validate(email, password);
        // se o user não é valido, retorna erro
        if (!user) throw new UnauthorizedException('Credenciais inválidas');
        const payload = { sub: user.id, email: user.email, name: user.name };
        return {
            access_token: await this.jwt.signAsync(payload),
            user: payload,
        };
    }

    //busca no banco pelo email 
    async validate(email: string, password: string) {
        const user = await this.userService.findByEmail(email);
        //se não encontrou user, retorna null
        if (!user) return null;
// compara o hash

        const ok = await bcrypt.compare(password, user.passwordHash);
    //
        if (!ok) return null;
        const { passwordHash, ...safe } = user;
        return safe;
    }
    async register(dto: CreateUserDTO) {
        const user = await this.userService.createUser(dto);
        const payload = { sub: user.id, email: user.email, name: user.name };
        return {
            access_token: await this.jwt.signAsync(payload),
            user: payload,
        };
    }
}