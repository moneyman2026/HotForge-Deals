import { Star, StarHalf, StarOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  rating: number;
  className?: string;
}

export function RatingStars({ rating, className }: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-0.5 text-amber-500', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full_${i}`} className="h-4 w-4 fill-current" />
      ))}
      {halfStar && <StarHalf className="h-4 w-4 fill-current" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty_${i}`} className="h-4 w-4 text-muted-foreground/50 fill-muted-foreground/20" />
      ))}
    </div>
  );
}
