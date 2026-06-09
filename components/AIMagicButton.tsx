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
    if (!address || !price) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter property address and price first.",
      });
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/magic', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ address, price, images }), });
      const data = await response.json();
      onGenerated(data);
      toast({
        title: "Magic Listing Created!",
        description: "AI has successfully generated your property listing.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "AI Generation Failed",
        description: "We couldn't generate your listing right now. Please try again later.",
      });
    } finally { setIsLoading(false); }
  };
  return (
    <Button onClick={handleMagic} type="button" variant="outline" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white" disabled={isLoading}>
      {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
      AI Magic Listing
    </Button>
  );
};
