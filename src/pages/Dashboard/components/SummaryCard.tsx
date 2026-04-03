import React from 'react';

type Category = 'Income' | 'Expense' | 'Balance';

interface SummaryCardProps {
    // children: React.ReactNode;
    className?: string;
    category?: Category;
    amount?: number;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({  className = '', category, amount }) => {
    return (
        <div
            className={`relative  flex flex-col justify-center
                overflow-hidden rounded-[var(--fa-r)] border border-[var(--fa-border)] bg-[var(--fa-surface)] 
                px-[22px] py-[20px] text-[var(--fa-ink)] 
                shadow-[var(--fa-shadow-sm)] hover:shadow-[var(--fa-shadow-md)] transition-shadow duration-300
                 max-sm:px-4 max-sm:py-[18px]   max-h-[120px] ${className}  [font-variant-numeric:tabular-nums]`}
        >
<h2 className="font-mono text-xs font-medium tracking-[1.2px] uppercase text-[var(--fa-ink3)] mb-[10px]">Total {category}</h2>
<h2 className="text-[30px] font-bold text-[var(--fa-ink)] tracking-[-1.2px] leading-none mb-2">
  {amount?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
</h2>

<div className="flex w-fit items-center bg-[var(--fa-green-bg)] gap-[3px] text-[11.5px] font-semibold px-2 py-[3px] rounded-[var(--fa-r-pill)]  ">
     12.5% <span className="text-green-500">▲</span>
</div>
          
        </div>
    );
};
