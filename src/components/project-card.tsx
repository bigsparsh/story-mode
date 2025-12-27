"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VoiceRecorder } from "@/components/voice-recorder";
import { QRCodeDisplay } from "@/components/qr-code-display";
import { Trash2, Play, Pause, ChevronDown, ChevronUp } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  audioUrl?: string;
  createdAt: string;
}

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
  onUpdate: () => void;
}

export function ProjectCard({ project, onDelete, onUpdate }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [audioUrl, setAudioUrl] = useState(project.audioUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  const handleRecordingComplete = (url: string) => {
    setAudioUrl(url);
    onUpdate();
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        onDelete(project.id);
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const togglePlayback = () => {
    if (!audioUrl) return;

    if (isPlaying && audioElement) {
      audioElement.pause();
      setIsPlaying(false);
    } else {
      const audio = new Audio(audioUrl);
      audio.onended = () => setIsPlaying(false);
      audio.play();
      setAudioElement(audio);
      setIsPlaying(true);
    }
  };

  return (
    <Card>
      <CardHeader className="cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {project.name}
              {audioUrl && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  Has Recording
                </span>
              )}
            </CardTitle>
            {project.description && (
              <CardDescription>{project.description}</CardDescription>
            )}
          </div>
          <div className="flex items-center gap-2">
            {audioUrl && (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlayback();
                }}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </div>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <VoiceRecorder
              projectId={project.id}
              onRecordingComplete={handleRecordingComplete}
            />
            
            {audioUrl ? (
              <QRCodeDisplay audioUrl={audioUrl} projectName={project.name} />
            ) : (
              <div className="flex items-center justify-center p-6 border rounded-lg bg-muted/50">
                <p className="text-muted-foreground text-center">
                  Record a story to generate a QR code
                </p>
              </div>
            )}
          </div>
          
          {audioUrl && (
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">Audio URL:</p>
              <p className="text-xs text-muted-foreground break-all">{audioUrl}</p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
