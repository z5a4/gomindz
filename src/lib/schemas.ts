import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const ProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required').max(100, 'Project name must be under 100 characters'),
  description: z.string().max(200, 'Description must be under 200 characters').optional().or(z.literal('')),
});

export const UpdateProjectSchema = ProjectSchema.partial();

export const NoteSchema = z.object({
  title: z.string().min(1, 'Task title is required').max(150, 'Title must be under 150 characters'),
  description: z.string().optional(),
  status: z.enum(['To Do', 'In Progress', 'Completed']).default('To Do'),
  projectId: z.string().optional(),
});

export const UpdateNoteSchema = NoteSchema.partial();

export function formatZodErrors(error: z.ZodError) {
  return error.issues.map((e) => ({
    field: e.path.join('.'),
    message: e.message,
  }));
}
