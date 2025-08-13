import { Body, Controller, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { SaveStudentHandler } from './save-student.handler';
import { SaveStudentDto } from './save-student.dto';
import { SaveStudentCommand } from './save-student.command';

@Controller('students')
export class SaveStudentController {
  constructor(private readonly handler: SaveStudentHandler) {}

  @Post()
  async saveStudent( 
    @Body() body: SaveStudentDto
  ) {
    const command = new SaveStudentCommand(body);
    const student = await this.handler.handle(command); 
    return { message: 'Student saved successfully.', student };
  }
}
