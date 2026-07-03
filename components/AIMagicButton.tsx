'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
interface MagicResult { title: string; description: string; tags: string[]; }
export const AIMagicButton: React.FC<{ onGenerated: (data: MagicResult) => void; address: string; price: string; images: string[] }> = ({ onGenerated, address, price, images }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const handleMagic = async () => {
    if (!address || !price) { toast({ variant: 'destructive', title: 'Missing Info', description: 'Address and price are required.' }); return; }
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/magic', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ address, price, images }), });
      if (!response.ok) throw new Error();
      const data = await response.json();
      onGenerated(data);
      toast({ title: 'Magic Complete!', description: 'AI listing generated successfully.' });
    } catch { toast({ variant: 'destructive', title: 'AI Failed', description: 'Problem generating listing. Please try again.' }); } finally { setIsLoading(false); }
  };
  return (
    <Button onClick={handleMagic} type="button" variant="outline" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white" disabled={isLoading} aria-label="Generate AI Magic Listing">
      {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Working Magic...</> : <><Sparkles className="w-4 h-4 mr-2" />AI Magic Listing</>}
    </Button>
  );
};
