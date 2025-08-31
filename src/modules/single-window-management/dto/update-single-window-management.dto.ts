import { PartialType } from '@nestjs/mapped-types';
import { CreateSingleWindowManagementDto } from './create-single-window-management.dto';

export class UpdateSingleWindowManagementDto extends PartialType(CreateSingleWindowManagementDto) {}
