import React from 'react'
import UserCard from './UserCard'
import UserDetails from './UserDetails'

const UserList = ({ users, onSelectUser, selectedUserId }) => {
    return (
        <div className="relative">
            {/* Header moved outside UL for valid HTML */}
            <h2 className='sticky top-0 bg-slate-900 z-10 w-full text-center font-medium text-xl py-2 text-orange-500 border-b border-slate-700'>
                Users List
            </h2>
            
            <ul className="divide-y divide-slate-700">
                {users.map((user, index) => {
                    // Use login.uuid for a reliable unique string comparison
                    const isSelected = selectedUserId === user.login?.uuid;
                    
                    return (
                        <li key={user.login?.uuid || index}>
                            <UserCard
                                user={user}
                                onClick={() => onSelectUser(user)}
                            />
                            
                            {/* Mobile/Small Screen Details */}
                            {isSelected && (
                                <div className="lg:hidden bg-slate-900 border-b border-blue-500/30">
                                    <UserDetails user={user} isMobile={true} />
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}

export default UserList