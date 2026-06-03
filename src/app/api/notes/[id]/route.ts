import { NextRequest, NextResponse } from 'next/server';
import { updateNote, deleteNote } from '@/lib/db';
import { UpdateNoteSchema, formatZodErrors } from '@/lib/schemas';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    if (!id) {
      return NextResponse.json({ error: 'Note ID is required' }, { status: 400 });
    }

    const body = await req.json();

    // Server-side schema validation
    const result = UpdateNoteSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: formatZodErrors(result.error) },
        { status: 400 }
      );
    }

    const updatedNote = await updateNote(id, {
      title: result.data.title?.trim(),
      description: result.data.description,
      status: result.data.status,
      projectId: result.data.projectId,
    });

    if (!updatedNote) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    return NextResponse.json(updatedNote);
  } catch (error) {
    console.error('Error in PUT /api/notes/[id]:', error);
    return NextResponse.json({ error: 'Failed to update note' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    if (!id) {
      return NextResponse.json({ error: 'Note ID is required' }, { status: 400 });
    }

    const success = await deleteNote(id);
    if (!success) {
      return NextResponse.json({ error: 'Note not found or could not be deleted' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in DELETE /api/notes/[id]:', error);
    return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 });
  }
}
