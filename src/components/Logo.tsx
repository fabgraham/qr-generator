type Props = { size?: number; src?: string };

export default function Logo({ size = 72, src = "src/assets/logo.png" }: Props) {
  return (
    <img
      src={src}
      alt="Logo"
      width={size}
      height={size}
      className="inline-block object-contain"
      onError={(e) => {
        const target = e.currentTarget as HTMLImageElement;
        target.src = "/favicon.svg";
      }}
    />
  );
}
