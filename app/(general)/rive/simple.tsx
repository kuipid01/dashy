import { useRive } from '@rive-app/react-canvas';

export default function ConfettiRive() {
  const { rive, RiveComponent } = useRive({

    src: '/rive/confetti.riv', 
    autoplay: true,
  });

  return (
    <RiveComponent
      // Removed the interactivity in this example since the original had autoplay: true
      // You should generally not use onMouseEnter/onMouseLeave logic if autoplay is true, 
      // but the path is the main issue.
      style={{ width: '200px', height: '200px' }} // Added styling for visibility
    />
  );
}