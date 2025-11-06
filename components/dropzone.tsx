"use client"
import { CloudUploadIcon } from 'lucide-react'
import React, { useState } from 'react'
import { Button } from './ui/button'
import imageCompression from 'browser-image-compression'
import { supabase } from '../lib/supabase'
import { authClient } from '@/lib/auth-client' 
import { toast } from 'sonner'
interface DropzoneProps {
  evenementId: string
}

export default function Dropzone({ evenementId }: DropzoneProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  
  // A. Récupérer l'utilisateur connecté
  const { data: sessionData } = authClient.useSession()
  const userId = sessionData?.user.id

  const handleFiles = async (files: FileList | File[]) => {
    const options = { /* ... vos options de compression ... */ }
    const processedFiles = []
    for (const file of files) {
      if (!file.type.startsWith('image/')) continue
      const compressedFile = await imageCompression(file, options)
      processedFiles.push(compressedFile)
    }

    setUploading(true)
    setProgress(0)
    
    // On n'a plus besoin de l'appel /check-quota ici,
    // l'API /save le fera pour chaque fichier.

    try {
      const uploadedFileNames: string[] = []
      for (let i = 0; i < processedFiles.length; i++) {
        const file = processedFiles[i];
        const cleanName = file.name.normalize('NFD').replace(/[^a-zA-Z0-9.\-_]/g, '_');
        
        // 1. Upload vers Supabase Storage
        const { data, error } = await supabase.storage
          .from('uploads')
          .upload(`${evenementId}/${cleanName}`, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: file.type,
          })
        if (error) {
          throw error
        }
        
        // 2. Enregistrement en BDD via l'API /save
        const chemin = `/uploads/${evenementId}/${cleanName}`;
        const res = await fetch('/api/photos/save', { // Utilise la route corrigée
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: chemin,
            evenementId,
            userId: userId, // <-- B. Passer l'ID de l'utilisateur
          }),
        });
        
        const json = await res.json()

        // C. Gérer l'erreur de quota
        if (!res.ok) {
          if (res.status === 403) { // 403 = Quota atteint
            toast.error(json.message || "Quota de photos atteint.");
            break; // Arrêter la boucle d'upload
          } else {
            throw new Error(json.message || "Erreur lors de l'enregistrement");
          }
        }
        
        uploadedFileNames.push(cleanName)
        setProgress(Math.round(((i + 1) / processedFiles.length) * 100))
      }
      
      if(uploadedFileNames.length > 0) {
        toast.success(`${uploadedFileNames.length} fichier(s) téléchargés avec succès !`)
      }
      
      setUploadedFiles((prev) => [...prev, ...uploadedFileNames])
    } catch (error: any) {
      console.error('Erreur lors du téléchargement :', error)
      toast.error(error.message || 'Erreur lors du téléchargement des fichiers.')
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files) // Convertir FileList en tableau
      await handleFiles(files)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 border-2 border-dashed rounded-lg bg-muted/20">
      <CloudUploadIcon className="w-12 h-12 text-muted-foreground" />
      <p className="mt-2 text-sm text-muted-foreground">Glissez et déposez vos photos ici</p>
      <Button
        variant="outline"
        className="mt-4"
        onClick={() => document.getElementById('fileInput')?.click()}
        disabled={uploading}
      >
        {uploading ? `Téléchargement... ${progress}%` : 'Choisir des photos'}
      </Button>
      <input
        id="fileInput"
        type="file"
        accept="image/*" // Accepter uniquement les fichiers image
        multiple // Permettre la sélection de plusieurs fichiers
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        id="fileInput"
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileChange} // Et elle est utilisée ici (ligne 124)
      />
      <div className="mt-4">
        <h3 className="text-sm font-semibold">Fichiers téléchargés :</h3>
        <ul className="mt-2 text-sm text-muted-foreground">
          {uploadedFiles.map((file, index) => (
            <li key={index}>{file}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
