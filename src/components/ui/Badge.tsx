import React from 'react';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'default' | 'info';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  pulse?: boolean;
}

export function Badge({ className = '', variant = 'default', pulse = false, children, ...props }: BadgeProps) {
  
  const variants = {
    success: "bg-[#2ED573]/10 text-[#2ED573] border-[#2ED573]/20",
    danger: "bg-[#FF4757]/10 text-[#FF4757] border-[#FF4757]/20",
    warning: "bg-[#FFA502]/10 text-[#FFA502] border-[#FFA502]/20",
    info: "bg-[#54ACBF]/10 text-[#54ACBF] border-[#54ACBF]/20",
    default: "bg-[#26658C]/20 text-[#C1E8FF] border-[#26658C]/30",
  };

  const dotColors = {
    success: "bg-[#2ED573]",
    danger: "bg-[#FF4757]",
    warning: "bg-[#FFA502]",
    info: "bg-[#54ACBF]",
    default: "bg-[#5483B3]",
  };

  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColors[variant]}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColors[variant]}`}></span>
        </span>
      )}
      {!pulse && (
        <span className={`inline-flex rounded-full h-1.5 w-1.5 ${dotColors[variant]}`}></span>
      )}
      {children}
    </span>
  );
}
