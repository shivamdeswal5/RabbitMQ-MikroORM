export class SaveStudentCommand {
    constructor(
        public readonly student: {
            name: string,
            email: string
        }
    ) { }
}
