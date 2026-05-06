import React from 'react'

const UserCard = ({ user, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="flex items-center gap-4 p-4 cursor-pointer transition-colors duration-200 hover:bg-slate-700 border-b border-slate-600 group"
        >
            {/* Avatar */}
            <div className="relative shrink-0">
                <img 
                    src={user.picture.thumbnail} 
                    alt={`${user.name.first} avatar`} 
                    className="w-12 h-12 rounded-full border-2 border-slate-500 group-hover:border-blue-400 transition-colors"
                />
            </div>

            {/* Info Container */}
            <div className="flex flex-col overflow-hidden">
                {/* Full Name: Title First Last */}
                <h3 className="font-bold text-slate-100 truncate">
                    <span className="text-slate-400 font-medium mr-1">{user.name.title}.</span>
                    {user.name.first} {user.name.last}
                </h3>
                
                {/* Full Location: City, State, Country */}
                <p className="text-sm text-slate-400 truncate">
                    {user.location.city}, {user.location.state}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    {user.location.country}
                </p>
            </div>
        </div>
    );
}

export default UserCard;