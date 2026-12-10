import { useEffect, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import { mediaUrl } from '../../../shared/config/api';

const FIELD = {
  primary: 'bg-primary-tint',
  secondary: 'bg-secondary-tint',
  pink: 'bg-pink-tint',
  yellow: 'bg-yellow-tint',
};

/**
 * CourseThumb — a course image on a tinted field. Courses without artwork
 * fall back to a drawn glyph on the same field, so a row never looks broken.
 */
export default function CourseThumb({ image, fallbackImage = '', accent = 'primary', position = 'center', className = '', children }) {
  const thumb = mediaUrl(image);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [thumb]);

  return (
    <div className={`relative overflow-hidden ${FIELD[accent]} ${className}`}>
      {thumb && !imageFailed ? (
        <img
          src={thumb}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: position }}
          onError={() => setImageFailed(true)}
        />
      ) : fallbackImage ? (
        <img
          src={fallbackImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-foreground">
          <Icon name="layers" size={28} />
        </span>
      )}
      {children}
    </div>
  );
}
