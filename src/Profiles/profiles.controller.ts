import {
    Controller,Get,Post,Body,Param,Put,
} from '@nestjs/common';

import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from '../dtos/create-profile.dto';
import { UpdateProfileDto } from '../dtos/update-profile.dto';

@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }

    @Post()
    create(@Body() dto: CreateProfileDto) {
        return this.profilesService.create(dto);
    }

    @Get()
    findAll() {
        return this.profilesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.profilesService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateProfileDto) {
        return this.profilesService.update(+id, dto);
    }

}