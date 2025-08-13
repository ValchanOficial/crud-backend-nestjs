import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CreateUserDto } from './dtos';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  afterEach(() => {
    // Reset the users array after each test
    appController['appService']['users'] = () => [];
  });

  describe('users', () => {
    it('should return an array of users', () => {
      expect(appController.getUsers().length).toEqual(0);
    });

    it('should return a user by id', () => {
      expect(appController.getUserById('1')).toBeNull();
    });

    it('should create a user', () => {
      const createUserDto: CreateUserDto = {
        name: 'John Doe',
        gender: 'Homem',
        email: 'john.doe@example.com',
        birthDate: new Date('1990-01-01'),
        birthPlace: 'São Paulo, Brazil',
        nationality: 'Brazilian',
        CPF: '123456789',
        createdAt: new Date(),
        updatedAt: null,
        deletedAt: null,
      };
      expect(appController.createUser(createUserDto).name).toEqual(
        createUserDto.name,
      );
      expect(appController.getUsers().length).toEqual(1);
    });

    it('should update a user', () => {
      const updateUserDto: Partial<CreateUserDto> = {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
      };
      const createdUser = appController.createUser({
        name: 'John Doe',
        gender: 'Homem',
        email: 'john.doe@example.com',
        birthDate: new Date('1990-01-01'),
        birthPlace: 'São Paulo, Brazil',
        nationality: 'Brazilian',
        CPF: '123456789',
        createdAt: new Date(),
        updatedAt: null,
        deletedAt: null,
      });
      const updatedUser = appController.updateUser(
        createdUser.id,
        updateUserDto,
      );
      expect(updatedUser).toBeDefined();
      expect(updatedUser?.name).toEqual(updateUserDto.name);
      expect(updatedUser?.email).toEqual(updateUserDto.email);
    });

    it('should delete a user', () => {
      const createdUser = appController.createUser({
        name: 'John Doe 2',
        gender: 'Homem',
        email: 'john.doe@example.com',
        birthDate: new Date('1990-01-01'),
        birthPlace: 'São Paulo, Brazil',
        nationality: 'Brazilian',
        CPF: '123456780',
        createdAt: new Date(),
        updatedAt: null,
        deletedAt: null,
      });
      expect(appController.deleteUser(createdUser.id)).toBe(true);
      expect(appController.getUserById(createdUser.id)).toBeNull();
      expect(appController.deleteUser('non-existing-id')).toBe(false);
      expect(appController.getUsers().length).toEqual(0);
    });
  });
});
