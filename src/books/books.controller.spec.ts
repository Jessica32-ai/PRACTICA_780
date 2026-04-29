import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

describe('BooksController', () => {
  let controller: BooksController;

  const mockBook = {
    id: '123',
    title: 'El principito',
    author: 'Antoine de Saint-Exupéry',
    genre: 'Ficción',
    pages: 120,
    rating: 5,
    status: 'read',
    startedAt: new Date(),
    finishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockBooksService = {
    create: jest.fn().mockResolvedValue(mockBook as never),
    findAll: jest.fn().mockResolvedValue([mockBook] as never),
    findOne: jest.fn().mockResolvedValue(mockBook as never),
    update: jest.fn().mockResolvedValue(mockBook as never),
    remove: jest.fn().mockResolvedValue(undefined as never),
    getStats: jest.fn().mockResolvedValue({
      totalBooks: 1,
      totalPages: 120,
      averageRating: 5,
    } as never),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        {
          provide: BooksService,
          useValue: mockBooksService,
        },
      ],
    }).compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('debería listar libros', async () => {
    expect(await controller.findAll()).toEqual([mockBook]);
  });

  it('debería crear un libro', async () => {
    expect(await controller.create(mockBook as any)).toEqual(mockBook);
  });

  it('debería obtener estadísticas', async () => {
    expect(await controller.getStats()).toEqual({
      totalBooks: 1,
      totalPages: 120,
      averageRating: 5,
    });
  });
});