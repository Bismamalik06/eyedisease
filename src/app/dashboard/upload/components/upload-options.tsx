'use client';

import { CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

function RadioCard(props: {
  value: string;
  title: string;
  description: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <Label
      htmlFor={props.value}
      className="relative flex cursor-pointer rounded-lg border bg-card p-4 shadow-sm focus-within:ring-2 focus-within:ring-primary has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary"
    >
      <RadioGroupItem value={props.value} id={props.value} className="sr-only" />
      <span className="flex flex-1">
        <span className="flex flex-col">
          <span className="block text-sm font-medium text-card-foreground">{props.title}</span>
          <span className="mt-1 flex items-center text-xs text-muted-foreground">{props.description}</span>
        </span>
      </span>
      <CheckCircle className="text-primary invisible h-5 w-5 -translate-y-px absolute top-4 right-4" />
    </Label>
  );
}

export default function UploadOptions() {
  return (
    <>
      <Card>
        <CardHeader>
          <legend className="text-lg font-semibold text-card-foreground">Image Quality</legend>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="high" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <RadioCard name="image-quality" value="high" title="High" description="Best for analysis" />
            <RadioCard name="image-quality" value="medium" title="Medium" description="Balanced option" />
            <RadioCard name="image-quality" value="low" title="Low" description="Faster uploads" />
          </RadioGroup>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <legend className="text-lg font-semibold text-card-foreground">File Type</legend>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="jpg" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <RadioCard name="file-type" value="jpg" title="JPG" description="Smaller file size" />
            <RadioCard name="file-type" value="png" title="PNG" description="Higher quality" />
          </RadioGroup>
        </CardContent>
      </Card>
    </>
  );
}
