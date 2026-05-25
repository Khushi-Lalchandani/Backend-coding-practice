import { Body, Controller, Get, Post, Param, Put, Delete } from "@nestjs/common";
import { NotesService } from "./notes.service";
import { createNoteDto } from "./dto/create-note.dto";
import { updateNoteDto } from "./dto/update-note.dto";
@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService) { }

    @Post('/add')
    create(@Body() dto: createNoteDto) {
        return this.notesService.create(dto)
    }

    @Get()
    getAllNotes() {
        return this.notesService.getAllNotes()
    }

    @Get("/:id")
    getById(@Param('id') id: number) {
        return this.notesService.getNoteById(+id)
    }

    @Put('/update')
    updateNote(@Body() dto: updateNoteDto) {
        return this.notesService.updateNote(dto)
    }

    @Delete('/:id')
    deleteById(@Param('id') id: number) {
        return this.notesService.deleteNote(+id)
    }
}