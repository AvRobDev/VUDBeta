import { Injectable } from '@nestjs/common';
import { CreateSingleWindowTestDto } from './dto/create-single-window-test.dto';
import { UpdateSingleWindowTestDto } from './dto/update-single-window-test.dto';

@Injectable()
export class SingleWindowTestService {
  create(createSingleWindowTestDto: CreateSingleWindowTestDto) {
    return 'This action adds a new singleWindowTest';
  }

  findAll() {
    return `This action returns all singleWindowTest`;
  }

  findOne(id: number) {
    return `This action returns a #${id} singleWindowTest`;
  }

  update(id: number, updateSingleWindowTestDto: UpdateSingleWindowTestDto) {
    return `This action updates a #${id} singleWindowTest`;
  }

  remove(id: number) {
    return `This action removes a #${id} singleWindowTest`;
  }
}
