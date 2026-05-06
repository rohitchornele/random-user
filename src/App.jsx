import { useEffect, useState } from 'react'
import UserList from './components/UserList';
import UserDetails from './components/UserDetails';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const limit = 10;

  const fetchUser = async (page) => {
    if (loading) return;

    setLoading(true);
    try {
      const res = await fetch(`https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=${limit}`)
      const data = await res.json();
      const newUsers = data.data.data;

      // CRITICAL: Append new users to the existing list
      setUsers((prev) => {
        // 1. Create a Set of existing UUIDs for fast lookup
        const existingIds = new Set(prev.map(u => u.login.uuid));

        // 2. Only keep users that aren't already in the list
        const filteredNew = newUsers.filter(u => !existingIds.has(u.login.uuid));

        return [...prev, ...filteredNew];
      });

      // Auto-select the first user only on the very first load
      if (page === 1 && newUsers.length > 0) {
        setSelectedUser(newUsers[0]);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser(currentPage);
  }, [currentPage]);

  const handleLoadMore = () => {
    setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden">
      {/* Sidebar: Takes full width on mobile, 1/3 on large screens */}
      <div className="w-full lg:w-1/3 flex flex-col border-r border-slate-700">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <UserList
            users={users}
            onSelectUser={setSelectedUser}
            selectedUserId={selectedUser?.login.uuid}
          />
        </div>

        <div className="bg-slate-900 border-t border-slate-700">
          <button onClick={handleLoadMore} className="cursor-pointer bg-orange-600 w-full p-4">
            Load More
          </button>
        </div>
      </div>

      {/* Right Sidebar: Hidden on mobile, visible on lg screens */}
      <div className="hidden lg:block lg:flex-1 p-8 overflow-y-auto bg-slate-900">
        <div className="max-w-2xl mx-auto">
          <UserDetails user={selectedUser} />
        </div>
      </div>
    </div>
  );
}

export default App;