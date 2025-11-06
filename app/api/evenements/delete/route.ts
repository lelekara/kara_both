// app/api/evenements/delete/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabaseAdmin"; // <-- 1. Importer le client Admin Supabase
// (Assurez-vous d'avoir créé le fichier lib/supabaseAdmin.ts comme vu précédemment)

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    // --- 2. LOGIQUE DE SUPPRESSION SUPABASE ---
    // Lister tous les fichiers dans le dossier de l'événement
    const { data: files, error: listError } = await supabaseAdmin
      .storage
      .from('uploads') // (ou le nom de votre bucket)
      .list(id);

    if (listError) {
      console.error("Erreur listage Supabase:", listError);
      // On continue quand même pour supprimer de Prisma, mais on log l'erreur
    }

    if (files && files.length > 0) {
      const filePaths = files.map(file => `${id}/${file.name}`);
      // Supprimer les fichiers
      const { error: removeError } = await supabaseAdmin
        .storage
        .from('uploads')
        .remove(filePaths);

      if (removeError) {
        console.error("Erreur suppression Supabase:", removeError);
      }
    }
    // --- FIN LOGIQUE SUPABASE ---

    // 3. Supprimer de Prisma (le CASCADE s'occupe des photos dans la BDD)
    await prisma.evenement.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("DELETE /api/evenements/delete error:", err);
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}