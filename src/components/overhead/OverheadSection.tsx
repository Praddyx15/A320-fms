import React from 'react';

interface OverheadSectionProps {
    title: string;
    children: React.ReactNode;
    width?: 'narrow' | 'medium' | 'wide';
    className?: string;
}

/**
 * OverheadSection - Panel section wrapper for organizing switches
 * Provides consistent styling and spacing for overhead panel sections
 */
const OverheadSection: React.FC<OverheadSectionProps> = ({
    title,
    children,
    width = 'medium',
    className = ''
}) => {
    const widthClasses = {
        narrow: 'min-w-[120px] max-w-[160px]',
        medium: 'min-w-[160px] max-w-[220px]',
        wide: 'min-w-[220px] max-w-[280px]'
    };

    return (
        <div
            className={`
        bg-[#2a2a2a] border-2 border-[#1a1a1a] rounded-lg p-3
        shadow-[inset_0_2px_4px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.4)]
        ${widthClasses[width]} ${className}
      `}
        >
            {/* Section Title */}
            <div className="text-center border-b border-gray-700 pb-2 mb-3">
                <h3 className="text-[10px] font-mono text-cyan-400 tracking-wider font-bold uppercase">
                    {title}
                </h3>
            </div>

            {/* Section Content */}
            <div className="flex flex-col gap-3">
                {children}
            </div>
        </div>
    );
};

export default OverheadSection;
