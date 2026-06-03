import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { Note } from '@/lib/db';

const tasks = [
  // To Do
  {
    title: "UI/UX Design in the age of AI",
    status: "To Do",
    description: JSON.stringify({
      badge: { label: "Important", bg: "bg-[#EEF2FF]", text: "text-[#6366F1]" },
      progress: "0%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=A", "https://api.dicebear.com/7.x/notionists/svg?seed=B"],
      moreAvatars: null,
      comments: "11",
      checks: "187"
    })
  },
  {
    title: "Responsive Website Design for 23 more clients",
    status: "To Do",
    description: JSON.stringify({
      badge: { label: "Meh", bg: "bg-[#F3E8FF]", text: "text-[#A855F7]" },
      progress: "0%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=C", "https://api.dicebear.com/7.x/notionists/svg?seed=D", "https://api.dicebear.com/7.x/notionists/svg?seed=E", "https://api.dicebear.com/7.x/notionists/svg?seed=F"],
      moreAvatars: "+3",
      comments: "32",
      checks: "115"
    })
  },
  {
    title: "Blog Copywriting (Low priority \uD83D\uDE05)",
    status: "To Do",
    description: JSON.stringify({
      badge: { label: "OK", bg: "bg-[#FEF9C3]", text: "text-[#EAB308]" },
      progress: "0%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=G", "https://api.dicebear.com/7.x/notionists/svg?seed=H"],
      moreAvatars: null,
      comments: "987",
      checks: "21.8K"
    })
  },
  {
    title: "Landing page for Azunyan senpai",
    status: "To Do",
    description: JSON.stringify({
      badge: { label: "Not that important", bg: "bg-[#FFE4E6]", text: "text-[#F43F5E]" },
      progress: "0%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=I", "https://api.dicebear.com/7.x/notionists/svg?seed=J"],
      moreAvatars: null,
      comments: "5",
      checks: "11"
    })
  },
  // In Progress
  {
    title: "Machine Learning Progress",
    status: "In Progress",
    description: JSON.stringify({
      badge: { label: "Important", bg: "bg-[#DCFCE7]", text: "text-[#22C55E]" },
      progress: "52%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=K", "https://api.dicebear.com/7.x/notionists/svg?seed=L"],
      moreAvatars: null,
      comments: "11",
      checks: "187"
    })
  },
  {
    title: "Learn Computer Science",
    status: "In Progress",
    description: JSON.stringify({
      badge: { label: "Meh", bg: "bg-[#F3E8FF]", text: "text-[#A855F7]" },
      progress: "30%",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=M", "https://api.dicebear.com/7.x/notionists/svg?seed=N", "https://api.dicebear.com/7.x/notionists/svg?seed=O", "https://api.dicebear.com/7.x/notionists/svg?seed=P"],
      moreAvatars: null,
      comments: "32",
      checks: "115"
    })
  },
  // Completed
  {
    title: "User flow confirmation for fintech App",
    status: "Completed",
    description: JSON.stringify({
      badge: { label: "Important", bg: "bg-[#EEF2FF]", text: "text-[#6366F1]" },
      progress: "Done",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=Q", "https://api.dicebear.com/7.x/notionists/svg?seed=R"],
      moreAvatars: null,
      comments: "11",
      checks: "2.2K"
    })
  },
  {
    title: "Do some usual chores",
    status: "Completed",
    description: JSON.stringify({
      badge: { label: "High Priority", bg: "bg-[#FEE2E2]", text: "text-[#EF4444]" },
      progress: "Done",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=S", "https://api.dicebear.com/7.x/notionists/svg?seed=T", "https://api.dicebear.com/7.x/notionists/svg?seed=U"],
      moreAvatars: null,
      comments: "1",
      checks: "87"
    })
  },
  {
    title: "Write a few articles for slothUI",
    status: "Completed",
    description: JSON.stringify({
      badge: { label: "OK", bg: "bg-[#DCFCE7]", text: "text-[#22C55E]" },
      progress: "Done",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=V"],
      moreAvatars: null,
      comments: "987",
      checks: "21.8K"
    })
  },
  {
    title: "Transform into a cyborg",
    status: "Completed",
    description: JSON.stringify({
      badge: { label: "OK", bg: "bg-[#FEF9C3]", text: "text-[#EAB308]" },
      progress: "Done",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=W", "https://api.dicebear.com/7.x/notionists/svg?seed=X", "https://api.dicebear.com/7.x/notionists/svg?seed=Y"],
      moreAvatars: "+3",
      comments: "987",
      checks: "21.8K"
    })
  },
  {
    title: "Design 100 landing page for client",
    status: "Completed",
    description: JSON.stringify({
      badge: { label: "Not that important", bg: "bg-[#FFE4E6]", text: "text-[#F43F5E]" },
      progress: "Done",
      avatars: ["https://api.dicebear.com/7.x/notionists/svg?seed=Z"],
      moreAvatars: null,
      comments: "5",
      checks: "11"
    })
  }
];

export async function GET() {
  try {
    const useMySQL = !!process.env.DATABASE_URL;
    let pool: mysql.Pool | null = null;
    
    if (useMySQL) {
      pool = mysql.createPool(process.env.DATABASE_URL!);
      await pool.query('DELETE FROM notes');
      
      for (let i = 0; i < tasks.length; i++) {
        const t = tasks[i];
        const id = 'task-' + Date.now() + '-' + i;
        await pool.query(
          'INSERT INTO notes (id, title, description, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
          [id, t.title, t.description, t.status, new Date(Date.now() - (tasks.length - i)*1000), new Date()]
        );
      }
    } else {
      const dataFilePath = path.join(process.cwd(), 'data.json');
      const mapped = tasks.map((t, i) => ({
        id: 'task-' + Date.now() + '-' + i,
        title: t.title,
        description: t.description,
        status: t.status,
        createdAt: new Date(Date.now() - (tasks.length - i)*1000).toISOString(),
        updatedAt: new Date().toISOString()
      }));
      fs.writeFileSync(dataFilePath, JSON.stringify(mapped, null, 2));
    }

    return NextResponse.json({ success: true, message: "Database seeded!" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
