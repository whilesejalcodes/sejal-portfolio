interface PhotoCardProps {
  src: string;
  alt: string;
  index: number;
  onClick: () => void;
}

export default function PhotoCard({
  src,
  alt,
  index,
  onClick,
}: PhotoCardProps) {
  const rotations = [-3, 2, -2, 3, -1, 1];

  return (
    <button
      type="button"
      className="snapshot-card"
      style={{
        transform: `rotate(${rotations[index % rotations.length]}deg)`,
      }}
      onClick={onClick}
      aria-label={`View ${alt}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="snapshot-image"
      />
    </button>
  );
}
