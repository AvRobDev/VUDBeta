import { PartialType } from '@nestjs/mapped-types';
import { CreateSingleWindowTestDto } from './create-single-window-test.dto';

export class UpdateSingleWindowTestDto extends PartialType(CreateSingleWindowTestDto) {}
