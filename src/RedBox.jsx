import { useState } from 'react';

const RedBox = ({ title }) => {
  const [count, setCount] = useState(0);

  return (
    <div
      className="p-3 m-3 rounded text-light"
      style={{
        backgroundColor: 'red',
        width: '200px',
        textAlign: 'center',
      }}
    >
      <h4>{title}</h4>
      <h2>{count}</h2>
      <div>
        <button
          className="btn btn-light m-1"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
        <button
          className="btn btn-light m-1"
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
      </div>
    </div>
  );
};

export default RedBox;
