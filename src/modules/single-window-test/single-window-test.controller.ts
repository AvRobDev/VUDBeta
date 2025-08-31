import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SingleWindowTestService } from './single-window-test.service';
import { CreateSingleWindowTestDto } from './dto/create-single-window-test.dto';
import { UpdateSingleWindowTestDto } from './dto/update-single-window-test.dto';

@Controller('single-window-test')
export class SingleWindowTestController {
  constructor(private readonly singleWindowTestService: SingleWindowTestService) {}

  @Post()
  create(@Body() createSingleWindowTestDto: CreateSingleWindowTestDto) {
    return this.singleWindowTestService.create(createSingleWindowTestDto);
  }

  @Get()
  findAll() {
    return this.singleWindowTestService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.singleWindowTestService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSingleWindowTestDto: UpdateSingleWindowTestDto) {
    return this.singleWindowTestService.update(+id, updateSingleWindowTestDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.singleWindowTestService.remove(+id);
  }
}
