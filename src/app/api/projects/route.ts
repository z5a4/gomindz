import { NextResponse } from 'next/server';
import { getProjects, createProject, Project } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { ProjectSchema, formatZodErrors } from '@/lib/schemas';

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Server-side schema validation
    const result = ProjectSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: formatZodErrors(result.error) },
        { status: 400 }
      );
    }

    const newProject: Project = {
      id: uuidv4(),
      name: result.data.name.trim(),
      description: result.data.description?.trim() || '',
    };

    const project = await createProject(newProject);
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
