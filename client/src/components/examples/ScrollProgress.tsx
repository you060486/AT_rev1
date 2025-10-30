import ScrollProgress from '../ScrollProgress';

export default function ScrollProgressExample() {
  return (
    <div className="h-[200vh]">
      <ScrollProgress />
      <div className="p-8">
        <p>Scroll down to see the progress bar in action</p>
      </div>
    </div>
  );
}
