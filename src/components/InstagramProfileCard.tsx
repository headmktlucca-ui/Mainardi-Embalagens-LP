import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../data/content';

interface InstagramProfileCardProps {
  className?: string;
  compact?: boolean;
}

export const InstagramProfileCard: React.FC<InstagramProfileCardProps> = ({
  className = '',
  compact = false,
}) => {
  const {
    username,
    name,
    url,
    avatar,
    postsCount,
    followersCount,
    followingCount,
    bio,
    category,
  } = INSTAGRAM_PROFILE;

  return (
    <div
      className={`bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-200 ${className}`}
    >
      {/* Top Bar with Instagram Gradient Icon & Header */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-2xs">
            <Instagram className="w-4 h-4" />
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-gray-800">
            Instagram Oficial
          </span>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-bold text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1"
        >
          <span>@{username}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Main Profile Info: Avatar + Name + Category */}
      <div className="flex items-start gap-3.5 mb-3.5">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative shrink-0 group"
          aria-label={`Perfil no Instagram de ${name}`}
        >
          <div className="p-0.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 rounded-full shadow-xs transition-transform duration-200 group-hover:scale-105">
            <div className="p-0.5 bg-white rounded-full">
              <img
                src={avatar}
                alt={name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover bg-gray-50"
              />
            </div>
          </div>
        </a>

        <div className="flex-1 min-w-0 pt-0.5">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold text-sm sm:text-base text-gray-900 hover:text-rose-600 transition-colors block truncate"
          >
            {name}
          </a>
          <span className="text-xs font-semibold text-rose-600 block truncate">
            @{username}
          </span>
          {category && (
            <span className="text-[10px] text-gray-500 block truncate mt-0.5 font-medium">
              {category}
            </span>
          )}
        </div>
      </div>

      {/* Profile Metrics Grid (Posts / Followers / Following) */}
      <div className="grid grid-cols-3 gap-1 my-3 py-2 px-3 bg-gray-50 rounded-xl border border-gray-100 text-center">
        <div>
          <span className="block font-black text-xs sm:text-sm text-gray-900">
            {postsCount}
          </span>
          <span className="block text-[10px] font-medium text-gray-500 uppercase tracking-tight">
            Posts
          </span>
        </div>
        <div className="border-x border-gray-200/80">
          <span className="block font-black text-xs sm:text-sm text-gray-900">
            {followersCount}
          </span>
          <span className="block text-[10px] font-medium text-gray-500 uppercase tracking-tight">
            Seguidores
          </span>
        </div>
        <div>
          <span className="block font-black text-xs sm:text-sm text-gray-900">
            {followingCount}
          </span>
          <span className="block text-[10px] font-medium text-gray-500 uppercase tracking-tight">
            Seguindo
          </span>
        </div>
      </div>

      {/* Profile Bio */}
      {!compact && (
        <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line mb-4 p-2.5 bg-gray-50/70 rounded-xl border border-gray-100 font-medium">
          {bio}
        </p>
      )}

      {/* Link Button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 hover:from-purple-700 hover:via-rose-600 hover:to-amber-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-2xs hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 group"
      >
        <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
        <span>Ver Perfil no Instagram</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-90 transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  );
};
