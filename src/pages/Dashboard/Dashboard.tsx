import React from 'react';
import { SummaryCard } from './components/SummaryCard';

interface DashboardProps {
    // Add your props here
}

const Dashboard: React.FC<DashboardProps> = () => {
    return (
        <div className="flex w-full h-full gap-6 p-6">


            <SummaryCard className="w-[300px] h-[150px]" category="Balance" amount={12450}>
                
            </SummaryCard>

              <SummaryCard className="w-[300px] h-[150px]" category="Expense" amount={12450}>
                
            </SummaryCard>

              <SummaryCard className="w-[300px] h-[150px]" category="Income" amount={12450}>
                
            </SummaryCard>
          



        </div>
    );
};

export default Dashboard;