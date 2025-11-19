import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const App = () => {
  const [show, setShow] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    alert("Note Added Successfully!");

    let copyTask = [...tasks];
    copyTask.push({ title, description });
    setTasks(copyTask);

    setTitle('');
    setDescription('');
  };

  return (
    <div className="relative bg-slate-900 text-[#daaf2fff] w-full min-h-screen p-10">
      <div className="max-w-[1200px] mx-auto grid gap-10 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">

        {/* Add New Note Card */}
        <div
          onClick={() => setShow(true)}
          className="card cursor-pointer hover:scale-105 duration-400 min-h-20 bg-cyan-700 border-white rounded-2xl flex items-center flex-col gap-4"
        >
          <Plus className="w-10 h-10 rounded-full bg-green-600" />
          <p className="tracking-wide">Add a new Note</p>
        </div>

        {/* Popup */}
        {show && (
          <div className="popup absolute bg-orange-900 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 rounded-2xl w-11/12 max-w-lg">
            <h3 className="text-xl font-bold tracking-wide text-center">
              Add a New Note
            </h3>

            <form
              onSubmit={submitHandler}
              className="flex flex-col gap-4"
            >
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-2xl border border-white/50 px-4 py-2"
                type="text"
                placeholder="Enter Heading...."
              />

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-2xl border border-white/50 px-4 py-2"
                rows="10"
                placeholder="Enter description here ...."
              ></textarea>

              <button
                className="bg-cyan-600 px-6 py-2 rounded-xl self-center"
                type="submit"
              >
                Add Note
              </button>
            </form>
          </div>
        )}

        {/* Render Notes */}
        {tasks.map((item, index) => (
          <div
            key={index}
            onClick={() => setShow(true)}
            className="card cursor-pointer hover:scale-105 duration-400 min-h-20 bg-cyan-700 border-white rounded-2xl flex items-center flex-col gap-4"
          >
            <Plus className="w-10 h-10 rounded-full bg-green-600" />
            <p className="tracking-wide">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
