'use client';
import { Mic, MicOff } from 'lucide-react';
import { useRef, useState } from 'react';

import { Button } from '@/components/ui/button';

import { ExerciseProps } from './exercise-types';
type Recognition = {
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend: () => void;
  onerror: () => void;
};
export function Speaking({ response, onChange, disabled }: ExerciseProps) {
  const [listening, setListening] = useState(false);
  const ref = useRef<Recognition | null>(null);
  const start = () => {
    const Ctor = (window as unknown as { webkitSpeechRecognition?: new () => Recognition })
      .webkitSpeechRecognition;
    if (!Ctor) return onChange('');
    const recognition = new Ctor();
    recognition.lang = 'es-ES';
    recognition.onresult = (event) => onChange(event.results[0][0].transcript);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    ref.current = recognition;
    setListening(true);
    recognition.start();
  };
  return (
    <div className="space-y-4 text-center">
      <Button
        type="button"
        size="lg"
        variant={listening ? 'danger' : 'primary'}
        disabled={disabled}
        onClick={() => (listening ? ref.current?.stop() : start())}
      >
        {listening ? <MicOff /> : <Mic />}
        {listening ? 'Stop listening' : 'Start speaking'}
      </Button>
      <p className="min-h-10 text-muted-foreground">
        {typeof response === 'string' && response
          ? `“${response}”`
          : 'Your transcript will appear here.'}
      </p>
    </div>
  );
}
