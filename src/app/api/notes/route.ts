import { NextRequest, NextResponse } from 'next/server';
import { getNotes, createNote } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { NoteSchema, formatZodErrors } from '@/lib/schemas';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');
    const notes = await getNotes(projectId || undefined);
    return NextResponse.json(notes);
  } catch (error) {
    console.error('Error in GET /api/notes:', error);
    return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server-side schema validation
    const result = NoteSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: formatZodErrors(result.error) },
        { status: 400 }
      );
    }

    const { title, description, status, projectId } = result.data;

    let finalDescription = description || '';
    try {
      let descObj = JSON.parse(finalDescription || '{}');
      if (typeof descObj !== 'object' || descObj === null) descObj = { text: finalDescription };

      descObj.comments = descObj.comments || Math.floor(Math.random() * 20 + 1).toString();
      descObj.checks = descObj.checks || Math.floor(Math.random() * 100 + 1).toString();
      descObj.progress = descObj.progress || '0%';
      descObj.avatars = descObj.avatars || ['https://api.dicebear.com/7.x/notionists/svg?seed=' + Math.random().toString(36).substring(7)];

      finalDescription = JSON.stringify(descObj);
    } catch (e) {
      finalDescription = JSON.stringify({
        text: finalDescription,
        comments: Math.floor(Math.random() * 20 + 1).toString(),
        checks: Math.floor(Math.random() * 100 + 1).toString(),
        progress: '0%',
        avatars: ['https://api.dicebear.com/7.x/notionists/svg?seed=' + Math.random().toString(36).substring(7)]
      });
    }

    const note = await createNote({
      id: uuidv4(),
      projectId: projectId || 'default-project-id',
      title: title.trim(),
      description: finalDescription,
      status: status || 'To Do'
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/notes:', error);
    return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
  }
}
