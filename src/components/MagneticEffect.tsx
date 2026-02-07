import { useRef, useState, type ReactNode } from 'react';

interface MagneticEffectProps {
    children: ReactNode;
    strength?: number; // How strong the pull is
}

const MagneticEffect = ({ children, strength = 0.5 }: MagneticEffectProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };

        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);

        setPosition({ x: x * strength, y: y * strength });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: `translate(${x}px, ${y}px)` }}
            className="transition-transform duration-200 ease-out cursor-pointer inline-block"
        >
            {children}
        </div>
    );
};

export default MagneticEffect;
