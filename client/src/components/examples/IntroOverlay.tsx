import IntroOverlay from '../IntroOverlay';

export default function IntroOverlayExample() {
  return (
    <IntroOverlay onComplete={() => console.log('Intro animation complete')} />
  );
}
