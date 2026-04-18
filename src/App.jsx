import React, { useState } from 'react';
import axios from 'axios';

const App = () => {

  const [UserData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=2&limit=16`
    );

    setUserData(response.data);
  };

  return (
    <div className=' '>
      <button
        onClick={getData}
        className='bg-green-300 py-4 m-25 rounded-lg active:scale-95'
      >
        Fetch Data
      </button>



      <div className='flex flex-wrap gap-5 justify-center'>
        {UserData.length > 0
          ? UserData.map((item, index) => (
            <a key={index}
              href={item.url}>
              <div className='w-100 h-full' key={index}>
                <p>{index}</p>
                <img className='w-100 h-80 object-cover rounded' src={item.download_url} alt="goddamn-photos" />
                <p className='text-lg font-bold'>{item.author}</p>
              </div>
            </a>
          ))
          : "no user available"}

      </div>

    </div>
  );
};

export default App;

