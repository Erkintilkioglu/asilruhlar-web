"use client"

import { useState, useRef } from "react"
import { Upload, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageUploadProps {
  value?: string | null
  onChange: (url: string | null, assetId?: string | null) => void
  label?: string
}

export function ImageUpload({ value, onChange, label = "Kapak Görseli" }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      handleFileUpload(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      handleFileUpload(file)
    }
  }

  const handleFileUpload = async (file: File) => {
    setIsUploading(true)
    try {
      // Convert file to base64 for local storage
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        // For now, store base64 or use local path
        onChange(base64, null)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Resim yükleme hatası:", error)
      alert("Resim yüklenirken bir hata oluştu.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemove = () => {
    onChange(null, null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-base font-semibold">{label}</label>
      
      {value ? (
        <div className="relative">
          <img 
            src={value} 
            alt="Kapak görseli" 
            className="w-full h-64 object-cover rounded-lg border border-border"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-3 right-3"
            onClick={handleRemove}
            disabled={isUploading}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
            ${isDragging 
              ? "border-primary bg-primary/5" 
              : "border-gray-300 hover:border-gray-400 bg-gray-50"
            }
            ${isUploading ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            disabled={isUploading}
          />
          
          {isUploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
              <div>
                <p className="font-medium text-foreground">Yükleniyor...</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Lütfen bekleyin
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <Upload className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Görsel yüklemek için tıklayın veya sürükleyin
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  PNG, JPG veya WebP (Maks. 5MB)
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
