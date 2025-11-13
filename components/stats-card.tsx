'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  suffix?: string;
}

export default function StatsCard({ icon, value, label, suffix = '' }: StatsCardProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Card className="text-center hover:shadow-lg transition-all hover:-translate-y-1">
      <CardContent className="pt-6">
        <div className="flex justify-center mb-4 text-[#445df1]">
          {icon}
        </div>
        <div
          className={`text-4xl font-bold text-gray-900 mb-2 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {value}{suffix}
        </div>
        <div className="text-gray-600">{label}</div>
      </CardContent>
    </Card>
  );
}

