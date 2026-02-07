// Lightweight ambient background - minimal performance impact

const FloatingHearts = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle gradient orbs - CSS only, no JS animation */}
      <div
        className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255,139,167,0.3) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255,198,199,0.3) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default FloatingHearts;
