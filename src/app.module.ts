import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SingleWindowTestModule } from './modules/single-window-test/single-window-test.module';
import { SingleWindowManagementModule } from './modules/single-window-management/single-window-management.module';

@Module({
  imports: [ SingleWindowTestModule, SingleWindowManagementModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
