import {
    Injectable,
    NotFoundException,
    ConflictException,
    BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
    import { CreateProfileDto } from '../dtos/create-profile.dto';
import { UpdateProfileDto } from '../dtos/update-profile.dto';

@Injectable()
export class ProfilesService {
    constructor(private prisma: PrismaService) {}

    // CREATE PROFILE
    async create(data: CreateProfileDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: data.userId },
        });

        if (!user) {
            throw new BadRequestException('userId inválido: usuário não existe.');
        }

        const existingProfile = await this.prisma.profile.findUnique({
            where: { userId: data.userId },
        });

        if (existingProfile) {
            throw new ConflictException('Usuário já possui um perfil.');
        }

        return this.prisma.profile.create({ data });
    }

    // 
    async findOne(id: number) {
        const profile = await this.prisma.profile.findUnique({
            where: { id },
            include: { user: true },
        });

        if (!profile) {
            throw new NotFoundException('Perfil não encontrado.');
        }

        return profile;
    }

    // UPDATE
    async update(id: number, data: UpdateProfileDto) {
        const profile = await this.prisma.profile.findUnique({
            where: { id },
        });

        if (!profile) {
            throw new NotFoundException('Perfil não encontrado.');
        }

        return this.prisma.profile.update({
            where: { id },
            data,
        });
    }

    // FIND ALL  
    async findAll() {
        return this.prisma.profile.findMany({
            include: { user: true },
        });
    }
}