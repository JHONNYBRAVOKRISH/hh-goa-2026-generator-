import { NextResponse } from "next/server";
import db from "@/server/db.js";

export async function POST(req: Request) {
  try {
    const { name, techStack } = await req.json();
    if (!name || !techStack) {
      return NextResponse.json({ success: false, error: "Name and Tech Stack required." }, { status: 400 });
    }

    const classes = db.prepare("SELECT * FROM builder_classes").all();
    const assignedClass = classes[Math.floor(Math.random() * classes.length)] || {
      id: 4,
      title: "AI Alchemist",
      description: "Transmuter of raw neural weights into autonomous agents",
      icon: "⚡",
      badge_color: "#FF007F"
    };

    const insertStmt = db.prepare("INSERT INTO badges (user_name, tech_stack, builder_class_id) VALUES (?, ?, ?)");
    const result = insertStmt.run(name.trim(), techStack.trim(), assignedClass.id);
    const badgeId = result.lastInsertRowid;
    const serialNumber = `HHG-2026-${String(badgeId).padStart(4, "0")}`;

    return NextResponse.json({
      success: true,
      badge: {
        id: badgeId,
        userName: name.trim(),
        techStack: techStack.trim(),
        serialNumber,
        builderClass: {
          id: assignedClass.id,
          title: assignedClass.title,
          description: assignedClass.description,
          icon: assignedClass.icon,
          color: assignedClass.badge_color || "#FF007F"
        }
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
