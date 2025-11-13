import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  review: string;
  timeAgo: string;
  rating?: number;
}

export default function ReviewCard({ name, review, timeAgo, rating = 5 }: ReviewCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-center gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <p className="text-gray-700 mb-4 italic">&quot;{review}&quot;</p>
        <div className="mt-auto">
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{timeAgo}</p>
        </div>
      </CardContent>
    </Card>
  );
}

