import { Injectable } from '@nestjs/common';
import { CreateSingleWindowManagementDto } from './dto/create-single-window-management.dto';
import { UpdateSingleWindowManagementDto } from './dto/update-single-window-management.dto';

@Injectable()
export class SingleWindowManagementService {
  create(createSingleWindowManagementDto: CreateSingleWindowManagementDto) {
    return 'This action adds a new singleWindowManagement';
  }

  findAll() {
    return `This action returns all singleWindowManagement`;
  }

  findOne(id: number) {
    return `This action returns a #${id} singleWindowManagement`;
  }

  update(id: number, updateSingleWindowManagementDto: UpdateSingleWindowManagementDto) {
    return `This action updates a #${id} singleWindowManagement`;
  }

  remove(id: number) {
    return `This action removes a #${id} singleWindowManagement`;
  }
}
