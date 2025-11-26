import { IsNotEmpty, Length } from "class-validator";

export class CreateUserDTO {
    @IsNotEmpty({
        message: " Nome é obrigatorio"
    })
    @Length(3, 100)
    name: string;
    email: string;


    @IsNotEmpty()
    passwordHash: string;
}