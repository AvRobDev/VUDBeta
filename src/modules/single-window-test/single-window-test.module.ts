import { Module } from '@nestjs/common';
import { SingleWindowTestService } from './single-window-test.service';
import { SingleWindowTestController } from './single-window-test.controller';

@Module({
  controllers: [SingleWindowTestController],
  providers: [SingleWindowTestService],
})
export class SingleWindowTestModule {}
