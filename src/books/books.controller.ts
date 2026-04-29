import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
    ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@ApiTags('Books')
@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Post()
    @ApiOperation({ summary: 'Crear un libro leído' })
    create(@Body() createBookDto: CreateBookDto) {
        return this.booksService.create(createBookDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todos los libros' })
    findAll() {
        return this.booksService.findAll();
    }

    @Get('stats')
    @ApiOperation({ summary: 'Obtener estadísticas de libros leídos' })
    getStats() {
        return this.booksService.getStats();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar un libro por ID' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.booksService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar un libro' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateBookDto: UpdateBookDto,
    ) {
        return this.booksService.update(id, updateBookDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un libro' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.booksService.remove(id);
    }
}