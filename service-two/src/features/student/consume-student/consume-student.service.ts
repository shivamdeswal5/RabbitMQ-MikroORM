import { Injectable } from '@nestjs/common';
import { StudentRepository } from 'src/infrastructure/repository/student/student.repository';
import { Student } from '../../../domain/student/student.entity';
import { ConsumeStudentCommand } from './consume-student.command';

@Injectable()
export class ConsumeStudentService {
  constructor(private readonly studentRepository: StudentRepository) {}

  async handleStudentCreated(data: ConsumeStudentCommand | any) {
    const payload = data?.student ? data.student : data;

    if (!payload?.name || !payload?.email) {
      console.log('Skipping invalid message:', data);
      return;
    }

    console.log('Received student data:', payload);

    const existing = await this.studentRepository.findByEmail(payload.email);
    if (existing) {
      console.log('Duplicate student. Skipping:', payload.email);
      return;
    }

    const student = new Student();
    student.name = payload.name;
    student.email = payload.email;

    await this.studentRepository.save(student);

    console.log('Student saved to DB:', student);
  }
}
