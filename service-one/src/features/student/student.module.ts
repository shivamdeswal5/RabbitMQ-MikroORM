import { Module } from '@nestjs/common';
import { SaveStudentModule } from './save-student/save-student.module';
import { MikroOrmDatabaseModule } from 'src/infrastructure/database/mikro-orm';

@Module({
  imports: [SaveStudentModule,MikroOrmDatabaseModule],
})
export class StudentModule {}
      