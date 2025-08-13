import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'John Doe',
    description: 'The name of the user',
    required: true,
  })
  name: string;

  @ApiProperty({
    example: 'Mulher',
    description: 'The gender of the user',
    enum: ['Mulher', 'Homem', 'Outro'],
  })
  gender: string | null;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'The email of the user',
  })
  email: string | null;

  @ApiProperty({
    example: '2023-01-01T00:00:00Z',
    description: 'The date of birth of the user',
    required: true,
  })
  birthDate: Date;

  @ApiProperty({
    example: 'São Paulo, Brazil',
    description: 'The place of birth of the user',
  })
  birthPlace: string | null;

  @ApiProperty({
    example: 'Brazilian',
    description: 'The nationality of the user',
  })
  nationality: string | null;

  @ApiProperty({
    example: '123456789',
    description: 'The CPF (Cadastro de Pessoa Física) of the user',
    required: true,
  })
  CPF: string;

  @ApiProperty({
    example: '2023-01-01T00:00:00Z',
    description: 'The date and time when the user was created',
  })
  createdAt: Date | null;

  @ApiProperty({
    example: '2023-01-01T00:00:00Z',
    description: 'The date and time when the user was last updated',
  })
  updatedAt: Date | null;

  @ApiProperty({
    example: null,
    description: 'The date and time when the user was deleted, if applicable',
  })
  deletedAt: Date | null;
}
