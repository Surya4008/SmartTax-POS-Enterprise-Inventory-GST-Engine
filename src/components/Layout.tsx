import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

import { useStore } from '../store/useStore';

export const Layout = () => {
    const { currentUser, setUserRole } = useStore();

    const handleRoleSwitch = () => {
        if (currentUser.role === 'admin') {
            setUserRole('staff');
        } else {
            const username = prompt("Enter Admin Username to switch:");
            if (username === 'admin') {
                setUserRole('admin');
            } else {
                alert("Invalid credentials!");
            }
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-auto w-full relative">
                <div className="fixed bottom-4 right-4 z-50">
                    <button
                        onClick={handleRoleSwitch}
                        title="Click to switch role"
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full shadow-lg hover:bg-slate-800 transition-all border border-slate-700"
                    >
                        <span className={`w-2 h-2 rounded-full animate-pulse ${currentUser.role === 'admin' ? 'bg-emerald-400' : 'bg-blue-400'}`} />
                        <span className="text-sm font-medium">
                            Viewing as {currentUser.role === 'admin' ? 'Admin' : 'Staff'}
                        </span>
                    </button>
                </div>
                <div className="p-4 lg:p-8 max-w-7xl mx-auto min-h-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
