import { useState, useEffect } from "react";

import { createChatRoom } from "../../services/ChatService";
import Contact from "./Contact";
import UserLayout from "../layouts/UserLayout";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AllUsers({
  users,
  chatRooms,
  setChatRooms,
  onlineUsersId,
  currentUser,
  changeChat,
}) {
  const [selectedChat, setSelectedChat] = useState();
  const [nonContacts, setNonContacts] = useState([]);
  const [contactIds, setContactIds] = useState([]);

  useEffect(() => {
    const Ids = chatRooms.map((chatRoom) => {
      return chatRoom.members.find((member) => member !== currentUser.uid);
    });
    setContactIds(Ids);
  }, [chatRooms, currentUser.uid]);

  useEffect(() => {
    setNonContacts(
      users.filter(
        (f) => f.uid !== currentUser.uid && !contactIds.includes(f.uid)
      )
    );
  }, [contactIds, users, currentUser.uid]);

  const changeCurrentChat = (index, chat) => {
    setSelectedChat(index);
    changeChat(chat);
  };

  const handleNewChatRoom = async (user) => {
    const members = {
      senderId: currentUser.uid,
      receiverId: user.uid,
    };
    const res = await createChatRoom(members);
    setChatRooms((prev) => [...prev, res]);
    changeChat(res);
  };

  return (
    <>
      <ul className="h-[33rem] overflow-auto px-3 pb-5">
        <h2 className="mb-2 mt-3 px-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
          Chats
        </h2>
        <li>
          {chatRooms.map((chatRoom, index) => (
            <div
              key={index}
              className={classNames(
                index === selectedChat
                  ? "bg-gradient-to-r from-sky-100 to-teal-50 text-slate-950 ring-1 ring-sky-200 dark:from-sky-500/20 dark:to-teal-500/10 dark:text-white dark:ring-sky-400/20"
                  : "cursor-pointer text-slate-700 transition duration-150 ease-in-out hover:bg-white hover:shadow-sm dark:text-slate-300 dark:hover:bg-slate-800/80",
                "mb-2 flex items-center rounded-2xl px-3 py-3 text-sm"
              )}
              onClick={() => changeCurrentChat(index, chatRoom)}
            >
              <Contact
                chatRoom={chatRoom}
                onlineUsersId={onlineUsersId}
                currentUser={currentUser}
              />
            </div>
          ))}
        </li>
        <h2 className="mb-2 mt-5 px-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
          Other Users
        </h2>
        <li>
          {nonContacts.map((nonContact, index) => (
            <div
              key={index}
              className="mb-2 flex cursor-pointer items-center rounded-2xl px-3 py-3 text-sm text-slate-700 transition duration-150 ease-in-out hover:bg-white hover:shadow-sm dark:text-slate-300 dark:hover:bg-slate-800/80"
              onClick={() => handleNewChatRoom(nonContact)}
            >
              <UserLayout user={nonContact} onlineUsersId={onlineUsersId} />
            </div>
          ))}
        </li>
      </ul>
    </>
  );
}
