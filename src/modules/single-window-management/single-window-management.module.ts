import { Module } from '@nestjs/common';
import { SingleWindowManagementService } from './single-window-management.service';
import { SingleWindowManagementController } from './single-window-management.controller';

@Module({
  controllers: [SingleWindowManagementController],
  providers: [SingleWindowManagementService],
})
export class SingleWindowManagementModule {}
