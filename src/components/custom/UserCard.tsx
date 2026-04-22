import { memo } from 'react';
import { Mail, Phone, MapPin, Building2, GraduationCap } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { capitalize } from '@/lib/common';
import type { User, UserRole } from '@/types/user';

interface UserCardProps {
  user: User;
}

function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

function getRoleVariantStyles(role: UserRole) {
  const userRoleVariantStyles = {
    admin: 'bg-brand-900 text-brand-100 border border-brand-700',
    moderator: 'bg-amber-950 text-amber-300 border border-amber-800',
    user: 'bg-dark-4 text-neutral-200 border border-dark-5',
  };
  return userRoleVariantStyles[role];
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article className='group relative flex flex-col rounded-2xl overflow-hidden border border-dark-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600'>
      <div className='p-6 flex flex-col gap-4 relative bg-dark-3 h-full'>
        {/* Header */}
        <div className='flex items-start gap-4'>
          <Avatar className='h-14 w-14 ring-2 ring-dark-4 group-hover:ring-brand-600 transition-all duration-300 shrink-0'>
            <AvatarImage
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              loading='lazy'
            />
            <AvatarFallback>
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>

          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-2 flex-wrap'>
              <h3 className='font-semibold text-base truncate text-white'>
                {user.firstName} {user.lastName}
              </h3>
              <Badge className={getRoleVariantStyles(user.role)}>
                {capitalize(user.role)}
              </Badge>
            </div>
            <p className='text-sm mt-0.5 truncate text-neutral-200'>
              @{user.username}
            </p>
            <p className='text-xs mt-1 text-neutral-300'>
              {user.company.title} • {user.company.department}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className='h-px bg-dark-5' />

        {/* Info rows */}
        <div className='flex flex-col gap-2.5'>
          <InfoRow
            icon={<Mail className='h-3.5 w-3.5' />}
            value={user.email}
            truncate
          />
          <InfoRow
            icon={<Phone className='h-3.5 w-3.5' />}
            value={user.phone}
          />
          <InfoRow
            icon={<MapPin className='h-3.5 w-3.5' />}
            value={`${user.address.city}, ${user.address.state}`}
          />
          <InfoRow
            icon={<Building2 className='h-3.5 w-3.5' />}
            value={user.company.name}
            truncate
          />
          <InfoRow
            icon={<GraduationCap className='h-3.5 w-3.5' />}
            value={user.university}
            truncate
          />
        </div>

        {/* Footer */}
        <div className='flex items-center justify-between text-xs pt-1 text-neutral-200'>
          <span>
            Age {user.age} · {user.gender}
          </span>
          <span>{user.bloodGroup}</span>
        </div>
      </div>
    </article>
  );
}

interface InfoRowProps {
  icon: React.ReactNode;
  value: string;
  truncate?: boolean;
}

function InfoRowComponent({ icon, value, truncate = false }: InfoRowProps) {
  return (
    <div className='flex items-center gap-2'>
      <span className='shrink-0 text-brand-500'>{icon}</span>
      <span
        className={cn('text-sm text-neutral-300', truncate && 'truncate')}
        title={truncate ? value : undefined}
      >
        {value}
      </span>
    </div>
  );
}
export const InfoRow = memo(InfoRowComponent);
