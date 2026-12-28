import React, { useState } from 'react';
import type { ResolvedPortrait } from '../data/portraitsData';

interface PortraitMediaProps {
  primary: ResolvedPortrait;
  wide?: ResolvedPortrait;
  wideMediaQuery?: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Renders a verified Shagun Singhal portrait using a native <picture> + <img>
 * with explicit aspect/dimensions and a single genuine secondary portrait fallback
 * if a source fails to decode — never initials, icons, or generated replacements.
 */
export function PortraitMedia({
  primary,
  wide,
  wideMediaQuery = '(min-width: 768px)',
  alt,
  loading = 'eager',
  fetchPriority,
  className = '',
  width,
  height,
  style,
}: PortraitMediaProps) {
  const [fallbackLevel, setFallbackLevel] = useState<0 | 1 | 2>(0);

  const imgSrc =
    fallbackLevel === 0
      ? primary.url
      : fallbackLevel === 1
        ? primary.secondaryUrl
        : wide?.url || primary.secondaryUrl;

  const wideSrc =
    wide && fallbackLevel === 0
      ? wide.url
      : wide && fallbackLevel === 1
        ? wide.secondaryUrl
        : undefined;

  const handleError = () => {
    setFallbackLevel((prev) => (prev === 0 ? 1 : prev === 1 ? 2 : 2));
  };

  const resolvedAlt = alt !== undefined ? alt : primary.alt;

  return (
    <picture>
      {wide && wideSrc && fallbackLevel < 2 && (
        <source
          media={wideMediaQuery}
          srcSet={wideSrc}
          width={wide.width}
          height={wide.height}
        />
      )}
      <img
        src={imgSrc}
        alt={resolvedAlt}
        width={width ?? primary.width}
        height={height ?? primary.height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onError={handleError}
        style={{
          objectPosition: primary.objectPosition ?? '50% 18%',
          opacity: 1,
          ...style,
        }}
        className={className}
      />
    </picture>
  );
}
