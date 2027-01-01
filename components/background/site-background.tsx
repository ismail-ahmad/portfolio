import { BackgroundBlobs } from './background-blobs';
import { BackgroundGrid } from './background-grid';

export function SiteBackground() {
  return (
    <div className="bg" aria-hidden="true">
      <BackgroundBlobs />
      <BackgroundGrid />
    </div>
  );
}