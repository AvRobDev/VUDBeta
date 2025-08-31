import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SingleWindowManagementService } from './single-window-management.service';
import { CreateSingleWindowManagementDto } from './dto/create-single-window-management.dto';
import { UpdateSingleWindowManagementDto } from './dto/update-single-window-management.dto';

@Controller('single-window-management')
export class SingleWindowManagementController {
  constructor(private readonly singleWindowManagementService: SingleWindowManagementService) {}

  @Post()
  create(@Body() createSingleWindowManagementDto: CreateSingleWindowManagementDto) {
    return this.singleWindowManagementService.create(createSingleWindowManagementDto);
  }

  @Get()
  findAll() {
    return this.singleWindowManagementService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.singleWindowManagementService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSingleWindowManagementDto: UpdateSingleWindowManagementDto) {
    return this.singleWindowManagementService.update(+id, updateSingleWindowManagementDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.singleWindowManagementService.remove(+id);
  }
}
