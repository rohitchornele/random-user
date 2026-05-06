import React from 'react'

const UserDetails = ({ user }) => {
    if (!user) {
        return (
            <div className="flex items-center justify-center h-full p-8 text-slate-500 italic border-2 border-dashed border-slate-700 rounded-lg">
                Select a user to see details
            </div>
        );
    }

    // Helper to format date strings
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-black rounded-xl shadow-2xl overflow-hidden border border-slate-700">
            {/* Header / Banner Area */}
            <div className="bg-linear-to-r from-orange-600 to-orange-900 p-6 flex flex-col items-center">
                <img 
                    src={user.picture.large} 
                    alt="User Profile" 
                    className="w-32 h-32 rounded-full border-4 border-slate-800 shadow-xl mb-4"
                />
                <h2 className="text-2xl font-bold text-white">
                    {user.name.title} {user.name.first} {user.name.last}
                </h2>
                <span className="text-indigo-100 opacity-80 text-sm font-mono">
                    @{user.login.username}
                </span>
            </div>

            {/* Main Content Grid */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Contact Section */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 border-b border-slate-700 pb-1">
                        Contact Information
                    </h3>
                    <DetailItem label="Email" value={user.email} />
                    <DetailItem label="Phone" value={user.phone} />
                    <DetailItem label="Cell" value={user.cell} />
                </div>

                {/* Personal Section */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 border-b border-slate-700 pb-1">
                        Personal Details
                    </h3>
                    <DetailItem label="Birthday" value={formatDate(user.dob.date)} />
                    <DetailItem label="Age" value={`${user.dob.age} years old`} />
                    <DetailItem label="User ID" value={user.id.value || "N/A"} />
                </div>

                {/* Address Section - Full Width */}
                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 border-b border-slate-700 pb-1">
                        Address
                    </h3>
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                        <p className="text-slate-200">
                            {user.location.street.number} {user.location.street.name}
                        </p>
                        <p className="text-slate-200">
                            {user.location.city}, {user.location.state} {user.location.postcode}
                        </p>
                        <p className="text-slate-400 font-semibold mt-1 uppercase text-xs tracking-tighter">
                            {user.location.country}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Small helper component for consistent labeling
const DetailItem = ({ label, value }) => (
    <div>
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-slate-200 break-all">{value}</p>
    </div>
);

export default UserDetails;