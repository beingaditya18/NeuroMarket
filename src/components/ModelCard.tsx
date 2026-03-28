import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Badge } from '@/components/ui';
import { formatPrice, formatAddress } from '@/lib/utils';

interface ModelCardProps {
  model: {
    id?: string;
    name: string;
    description: string;
    price?: number;
    currency?: string;
    creator: string;
    totalUsage?: number;
    averageRating?: number;
    isActive?: boolean;
    category?: string;
    ipfsHash?: string;
  };
  onUse?: (modelId: string) => void;
  onView?: (modelId: string) => void;
  showActions?: boolean;
  compact?: boolean;
}

export default function ModelCard({ 
  model, 
  onUse, 
  onView, 
  showActions = true, 
  compact = false 
}: ModelCardProps) {
  if (!model) return null;

  const modelId = model.id || model.ipfsHash || '';
  const price = model.price ?? 0;
  const currency = model.currency || 'ETH';
  const rating = model.averageRating || 0;
  const usage = model.totalUsage || 0;

  return (
    <Card className={compact ? 'h-fit' : 'h-full'}>
      <CardHeader className={compact ? 'pb-3' : undefined}>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className={compact ? 'text-lg' : 'text-xl'}>
              {model.name}
            </CardTitle>
            <CardDescription className="mt-1 line-clamp-2">
              {model.description}
            </CardDescription>
          </div>
          {model.isActive !== false && (
            <Badge variant="success" className="ml-2 shrink-0">
              Active
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className={compact ? 'py-3' : 'space-y-4'}>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price:</span>
            <span className="font-medium">{formatPrice(price, currency)}</span>
          </div>
          
          {usage > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Usage:</span>
              <span className="font-medium">{usage.toLocaleString()}</span>
            </div>
          )}
          
          {rating > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Rating:</span>
              <span className="font-medium">⭐ {rating.toFixed(1)}/5</span>
            </div>
          )}
          
          <div className="flex justify-between col-span-2">
            <span className="text-muted-foreground">Creator:</span>
            <span className="font-medium text-xs">{formatAddress(model.creator)}</span>
          </div>
        </div>
        
        {model.category && (
          <Badge variant="outline" className="w-fit">
            {model.category}
          </Badge>
        )}
      </CardContent>
      
      {showActions && (
        <CardFooter className="gap-2">
          <Button 
            className="flex-1" 
            onClick={() => onUse?.(modelId)}
            disabled={!modelId}
          >
            Use Model
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onView?.(modelId)}
            disabled={!modelId}
          >
            Details
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
