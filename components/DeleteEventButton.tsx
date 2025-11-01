"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface DeleteEventButtonProps {
  eventId: string;
}

const DeleteEventButton: React.FC<DeleteEventButtonProps> = ({ eventId }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
      return;
    }

    setIsDeleting(true);

    try {
      const res = await fetch(`/api/evenements/delete?id=${encodeURIComponent(eventId)}`, {
        method: "DELETE",
        credentials: "same-origin",
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Erreur lors de la suppression");
      }

      // rafraîchit les données côté serveur (Next.js app router)
      router.refresh();
      alert("Événement supprimé avec succès");
    } catch (error) {
      console.error("Delete event error:", error);
      alert("Une erreur s'est produite lors de la suppression de l'événement");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700 disabled:opacity-50"
    >
      {isDeleting ? "Suppression..." : "Supprimer"}
    </button>
  );
};

export default DeleteEventButton;
