'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { suggestEducationalResources } from '@/ai/flows/educational-resource-suggestions';
import { Skeleton } from '@/components/ui/skeleton';
import { Link, BookOpen } from 'lucide-react';

type SuggestionResult = {
  resources: string[];
};

const eyeConditions = [
  'Diabetic Retinopathy',
  'Glaucoma',
  'Macular Degeneration',
  'Cataracts',
];

export default function ResourceFinder() {
  const [selectedCondition, setSelectedCondition] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionResult | null>(null);
  const { toast } = useToast();

  const handleFindResources = async () => {
    if (!selectedCondition) {
      toast({
        title: 'No condition selected',
        description: 'Please select an eye condition from the list.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setSuggestions(null);

    try {
      const result = await suggestEducationalResources({ eyeCondition: selectedCondition });
      setSuggestions(result);
    } catch (error) {
      console.error('Failed to get resources:', error);
      toast({
        title: 'Error',
        description: 'Could not fetch educational resources. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">AI Resource Suggester</CardTitle>
        <CardDescription>
          Select an eye condition to get a list of AI-curated educational resources from reputable sources.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Select onValueChange={setSelectedCondition} value={selectedCondition}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select an eye condition..." />
            </SelectTrigger>
            <SelectContent>
              {eyeConditions.map((condition) => (
                <SelectItem key={condition} value={condition}>
                  {condition}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleFindResources} disabled={isLoading} className="sm:w-auto">
            {isLoading ? 'Searching...' : 'Find Resources'}
          </Button>
        </div>
        <div className="pt-4">
          {isLoading && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Fetching resources...</h3>
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-5/6" />
            </div>
          )}
          {suggestions && (
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <BookOpen className='w-5 h-5'/>
                Suggested Resources for {selectedCondition}
              </h3>
              <ul className="space-y-3 list-inside">
                {suggestions.resources.map((url, index) => {
                    let domain = "source";
                    try {
                        domain = new URL(url).hostname.replace('www.', '');
                    } catch (e) { /* ignore invalid urls */ }
                    return (
                        <li key={index} className="bg-muted/50 p-3 rounded-md">
                            <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 text-primary hover:underline"
                            >
                                <Link className="w-4 h-4 shrink-0" />
                                <span className='flex-1 truncate'>{url}</span>
                                <span className='text-xs text-muted-foreground ml-auto'>{domain}</span>
                            </a>
                        </li>
                    )
                })}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
