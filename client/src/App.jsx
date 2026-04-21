import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const url = "http://localhost:5001/api/product";
    const res = await axios.get(url);

    console.log(res.data);
    setData(res.data)
  };

  return (
    <>
      <div>
        {data.map((item, index)=>{
          return <li key={index}>{item.name} {item.price} {item.createAt}</li>
        })}
      </div>
    </>
  );
}

export default App;
