import { EntityManager, EntityRepository } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable } from '@nestjs/common';
import { Student } from '../../../domain/student/student.entity';

@Injectable()
export class StudentRepository {
  constructor(
    @InjectRepository(Student)
    private readonly repository: EntityRepository<Student>,
    private readonly em: EntityManager,
  ) {}

  async findByEmail(email: string): Promise<Student | null> {
    return this.repository.findOne({ email });
  }

  async save(student: Student): Promise<void> {
    this.em.persist(student);
    await this.em.flush();
  }
}
