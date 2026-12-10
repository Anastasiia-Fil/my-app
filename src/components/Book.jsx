import React, { useState } from "react";

function Book(props) {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div>
      <h2>{props.title}</h2>

      <p>Author: {props.author}</p>
      <p>Price: ${props.price}</p>

      <p>Current Page: {currentPage}</p>

      <button onClick={() => setCurrentPage(currentPage + 1)}>
        Read Next Page
      </button>
    </div>
  );
}

export default Book;