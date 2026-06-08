import { useEffect, useState } from "react";
import { fetchApi } from "../Api/Api";

export default function Oquvchilar() {
  const [users, setUsers] = useState([]);
  const [isopen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [familiya, setFamiliya] = useState("");
  const [fan, setFan] = useState("");
  const [isedit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function datas() {
      try {
        const data = await fetchApi(`oqituvchilar`);
        if (data.status === 200) {
          setUsers(data.data);
        }
      } catch (error) {
        console.log(error);
      }
    }
    datas();
  }, []);

  const handleCreate = async () => {
    try {
      const res = await fetchApi.post(`oqituvchilar`, {
        ism: name,
        familiya: familiya,
        fan: fan,
      });
      if (res.status === 200 || res.status === 201) {
        setUsers((prev) => [...prev, res.data]);
        setName("");
        setFamiliya("");
        setFan("");
      }
    } catch (error) {
      alert("Xatolik yuz berdi.");
      console.log(error);
    }
    //  display: isopen ? "block" : "none"
  };
  const handleDelete = async (id) => {
    try {
      const res = await fetchApi.delete(`oqituvchilar/${id}`);
      if (res.status === 200 || res.status === 201) {
        setUsers((prev) => prev.filter((room) => room.id !== id));
      }
    } catch (error) {
      alert("Xatolik yuz berdi.");
      console.log(error);
    }
    //  display: isopen ? "block" : "none"
  };
  const handleEdit = async () => {
        try {
      const res = await fetchApi.put(`oqituvchilar/${editId}`, {
        ism: name,
        familiya: familiya,
        fan: fan,
      });
      if (res.status === 200 || res.status === 201) {
        setUsers((prev) => prev.map((user) => (user.id === editId ? { ...user, ism: name, familiya: familiya, fan: fan } : user)));
        setName("");
        setFamiliya("");
        setFan("");
        setIsEdit(false);
        setEditId(null);
      }
    } catch (error) {
      alert("Xatolik yuz berdi.");
      console.log(error);
    }
  };

  return (
    <div className="p-6 h-full w-auto relative ">
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed right-100 inset-0 bg-black/20 transition-opacity duration-300 ${
          isopen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      ></div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4">O'qtuvchilar ro'yxati</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#00163dda] hover:bg-[#00163df1] cursor-pointer  text-white text-sm py-2 px-4 rounded"
        >
          <i className="fa-solid fa-plus"></i> O'qtuvchi qo'shish
        </button>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <table>
          <thead>
            <tr>
              <th className="p-2 border-b text-left">Id</th>
              <th className="p-2 border-b text-left">Ism</th>
              <th className="p-2 border-b text-left">Familiya</th>
              <th className="p-2 border-b text-left">Fan</th>
              <th className="p-2 border-b text-left">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr key={user.id} className=" ">
                  <td className="p-2 border-b w-10">{index + 1}</td>
                  <td className="p-2 border-b w-120">{user.ism}</td>
                  <td className="p-2 border-b w-120">{user.familiya}</td>
                  <td className="p-2 border-b w-120">{user.fan}</td>
                  <td className=" p-3.5 border-b w-20 flex gap-3 ">
                    <i
                      onClick={() => {
                        setIsOpen(true);
                        setIsEdit(true);
                        setEditId(user.id);
                        setName(user.ism);
                        setFamiliya(user.familiya);
                        setFan(user.fan);
                      }}
                      className="fa-solid fa-pen text-[#8f8f8f]"
                    ></i>
                    <i
                      onClick={() => handleDelete(user.id)}
                      className="fa-solid fa-trash text-[#8f8f8f]"
                    ></i>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div
        className="bg-white absolute w-100 h-full top-0 right-0 p-6 pt-8 flex flex-col"
        style={{ display: isopen ? "flex" : "none" }}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {isedit ? "O'qituvchi tahrirlash" : "O'qituvchi qo'shish"}
          </h2>

          <button
            onClick={() => setIsOpen(false)}
            className=" text-gray-500 hover:text-gray-700"
          >
            <i className="fa-solid fa-xmark cursor-pointer"></i>
          </button>
        </div>
        <p className="text-[13px] mt-2">
          {isedit
            ? "Bu yerda siz O'qituvchi ma'lumotlarini tahrirlashingiz mumkin."
            : "Bu yerda siz yangi O'qituvchi qo'shishingiz mumkin."}
        </p>
        <div>
          <h2 className="text-[14px] font-bold my-2 mt-8">Ismini kiriting</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 focus:border-[#00163d] rounded-md p-2 w-full outline-none"
            type="text"
          />
        </div>
        <div>
          <h2 className="text-[14px] font-bold my-2 mt-8">
            Familiyasini kiriting
          </h2>
          <input
            value={familiya}
            onChange={(e) => setFamiliya(e.target.value)}
            className="border border-gray-300 focus:border-[#00163d] rounded-md p-2 w-full outline-none"
            type="text"
          />
        </div>
        <div>
          <h2 className="text-[14px] font-bold my-2 mt-8">Fanini kiriting</h2>
          <input
            value={fan}
            onChange={(e) => setFan(e.target.value)}
            className="border border-gray-300 focus:border-[#00163d] rounded-md p-2 w-full outline-none"
            type="text"
          />
        </div>
        <div className="flex gap-4 justify-end mt-auto">
          <button
            onClick={() => setIsOpen(false)}
            className="bg-white hover:bg-[#00163d16] cursor-pointer border border-[#00163d] font-black  text-[#00163dda] text-sm py-2 px-6 rounded"
          >
            Berkitish
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              isedit ? handleEdit() : handleCreate();
            }}
            className="bg-[#00163dda] hover:bg-[#00163df1] cursor-pointer  text-white  font-medium text-sm py-2 px-6 rounded"
          >
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}
