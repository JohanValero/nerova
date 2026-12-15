// Iluminación cenital muy tenue, tipo estudio fotográfico.

export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute -top-64 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] rounded-full bg-amber-100 blur-[160px] opacity-[0.045]" />
    </div>
  );
}
