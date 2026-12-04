import { Clock, UserRound } from "lucide-react";
import { useNavigate } from "react-router";

const UserCard = ({ user }) => {
  const isOnline = user.lastSeen === null;

  let navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/chat/${user._id}`)}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
            <UserRound size={28} />
          </div>

          <span
            className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
              isOnline ? "bg-green-500" : "bg-gray-400"
            }`}
          />
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 font-semibold text-base truncate">
            {user.username}
          </h3>

          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                isOnline
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>

          {!isOnline && (
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <Clock size={13} />
              Last seen: {new Date(user.lastSeen).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserCard;
