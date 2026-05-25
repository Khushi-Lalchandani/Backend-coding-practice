import { Injectable } from "@nestjs/common";
import { notes } from "notes.data";
import { createNoteDto } from "./dto/create-note.dto";
import { updateNoteDto } from "./dto/update-note.dto";
@Injectable()
export class NotesService {
    private notes = notes
    create(dto: createNoteDto) {
        const newNote = {
            id: notes.length + 1,
            title: dto.title,
            content: dto.content,
            createdAt: new Date().toISOString()

        }
        this.notes.push(newNote)

        return {
            success: true,
            status: 201,
            message: 'Note created successfully',
            data: dto
        }
    }

    getAllNotes() {
        return {
            success: true,
            status: 200,
            message: 'Successfully retrieved all the notes',
            data: this.notes
        }
    }

    getNoteById(id: number) {
        const note = this.notes.find(n => n.id === +id)
        if (!note) {
            return {
                success: false,
                status: 404,
                message: 'Note not found',
                data: null
            }
        } else {

            return {
                success: true,
                status: 201,
                message: 'Note retrieved using id',
                data: note
            }
        }
    }

    updateNote(dto: updateNoteDto) {
        const noteIndex = this.notes.findIndex(n => n.id === +dto.id);
        if (noteIndex === -1) {
            return {
                success: false,
                status: 404,
                message: 'Attempt to update unavailable note',
                updatedNote: null
            };
        }

        this.notes[noteIndex] = {
            ...this.notes[noteIndex],
            ...dto,
            id: +dto.id
        };
        return {
            success: true,
            status: 200,
            message: 'Note updated successfully',
            data: this.notes[noteIndex]
        };
    }
    deleteNote(id: number) {
        const noteIndex = this.notes.findIndex(n => n.id === id);

        if (noteIndex === -1) {
            return {
                success: false,
                status: 404,
                message: 'Attempt to delete unavailable note'
            };
        }

        this.notes.splice(noteIndex, 1);

        return {
            success: true,
            status: 200,
            message: 'Note deleted successfully',
            data: this.notes
        };
    }


}