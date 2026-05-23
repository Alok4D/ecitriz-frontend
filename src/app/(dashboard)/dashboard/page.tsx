import { redirect } from 'next/navigation';
export const dynamic = "force-dynamic";
const DashboardPAGe = () => {
    redirect('/dashboard/overview');

    return (
        <div>
            
        </div>
    );
};

export default DashboardPAGe;