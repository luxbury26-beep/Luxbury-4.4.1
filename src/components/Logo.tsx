export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`font-sans font-bold tracking-[0.4em] text-xl md:text-2xl whitespace-nowrap ${light ? 'text-white' : 'text-navy'}`}>
      L U X B U R Y
    </div>
  );
}

