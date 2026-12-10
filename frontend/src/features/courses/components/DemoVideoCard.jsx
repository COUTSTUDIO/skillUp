import { useState } from 'react';
import { Button } from '../../../components/ui';
import CourseThumb from './CourseThumb';
import { Icon, Panel } from '../../../components/ui';
import { mediaUrl } from '../../../shared/config/api';

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="h-8 w-8 rounded-pill border-2 border-border-strong border-t-foreground motion-safe:animate-spin"
    />
  );
}

/** Shared frame for the message states, so they occupy the same space as the video. */
function VideoMessage({ icon, title, children }) {
  return (
    <div
      role="status"
      className="flex aspect-video flex-col items-center justify-center rounded-md border border-dashed border-border-strong bg-surface px-4 text-center"
    >
      <Icon name={icon} size={24} className="text-muted" />
      <p className="type-small mt-2 font-medium">{title}</p>
      {children}
    </div>
  );
}

/**
 * DemoVideoCard — Option 1 on the course page. Phases:
 *   idle    poster + play button (nothing is downloaded yet)
 *   loading <video> is mounted and buffering, spinner on top
 *   ready   playing with native controls
 *   error   the file failed to load; offers a retry
 * A course without `demoVideo` shows the unavailable message instead.
 */
export default function DemoVideoCard({ course }) {
  const { title, image, accent, demoVideo } = course;
  const [phase, setPhase] = useState('idle');
  const [attempt, setAttempt] = useState(0);

  const retry = () => {
    setAttempt((count) => count + 1);
    setPhase('loading');
  };

  let content;
  if (!demoVideo) {
    content = (
      <VideoMessage icon="info" title="Demo video coming soon">
        <p className="type-caption mt-1">Request a live demo in the meantime.</p>
      </VideoMessage>
    );
  } else if (phase === 'error') {
    content = (
      <VideoMessage icon="info" title="This video could not be loaded">
        <Button variant="outline" size="sm" className="mt-3" onClick={retry}>
          Try again
        </Button>
      </VideoMessage>
    );
  } else if (phase === 'idle') {
    content = (
      <CourseThumb image={demoVideo.poster ?? image} accent={accent} className="aspect-video rounded-md">
        <button
          type="button"
          onClick={() => setPhase('loading')}
          aria-label={`Play demo video for ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-foreground/10 transition-colors duration-fast ease-standard hover:bg-foreground/20"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-pill bg-background text-foreground">
            <Icon name="play" size={22} className="translate-x-0.5" />
          </span>
        </button>
      </CourseThumb>
    );
  } else {
    content = (
      <div className="relative aspect-video overflow-hidden rounded-md bg-foreground">
        <video
          key={attempt}
          src={mediaUrl(demoVideo.src)}
          poster={mediaUrl(demoVideo.poster)}
          controls
          autoPlay
          playsInline
          onLoadedData={() => setPhase('ready')}
          onError={() => setPhase('error')}
          className="h-full w-full"
        >
          Your browser does not support video playback.
        </video>
        {phase === 'loading' && (
          <div role="status" className="absolute inset-0 flex items-center justify-center bg-background/70">
            <Spinner />
            <span className="sr-only">Loading video…</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Panel aria-labelledby="demo-video-title" className="flex h-full flex-col p-6">
      <h2 id="demo-video-title" className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">
        Watch a demo video
      </h2>
      <p className="type-small mt-1 text-muted">See how this course is taught before you decide.</p>
      <div className="mt-4">{content}</div>
    </Panel>
  );
}
