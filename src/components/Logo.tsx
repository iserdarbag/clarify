import { GraduationCap } from 'lucide-react';

export default function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className={`flex items-center justify-center rounded-full bg-blue-600 text-white ${large ? 'h-12 w-12' : 'h-8 w-8'}`}>
      <GraduationCap className={large ? 'h-7 w-7' : 'h-5 w-5'} />
    </span>
  );
}
