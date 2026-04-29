import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BooksService } from './books.service';
import { Book } from './entities/book.entity';

describe('BooksService', () => {
  let service: BooksService;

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

  const mockRepository = {
    create: jest.fn().mockReturnValue(mockBook),
    save: jest.fn().mockResolvedValue(mockBook as never),
    find: jest.fn().mockResolvedValue([mockBook] as never),
    findOne: jest.fn().mockResolvedValue(mockBook as never),
    remove: jest.fn().mockResolvedValue(mockBook as never),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BooksService,
        {
          provide: getRepositoryToken(Book),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  it('debería crear un libro', async () => {
    expect(await service.create(mockBook as any)).toEqual(mockBook);
  });

  it('debería listar libros', async () => {
    expect(await service.findAll()).toEqual([mockBook]);
  });

  it('debería buscar un libro por id', async () => {
    expect(await service.findOne('123')).toEqual(mockBook);
  });

  it('debería obtener estadísticas', async () => {
    expect(await service.getStats()).toEqual({
      totalBooks: 1,
      totalPages: 120,
      averageRating: 5,
    });
  });

  it('debería eliminar un libro', async () => {
    await expect(service.remove('123')).resolves.toBeUndefined();
  });
});