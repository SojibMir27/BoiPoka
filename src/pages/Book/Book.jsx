// import React, { use } from "react";

import { Star } from "lucide-react";
import { Link } from "react-router";

const Book = ({ book }) => {
  //   const data = use(bookPromise);
  //   console.log(data);
  //   console.log(book);

  const {
    yearOfPublishing,
    bookId,
    bookName,
    author,
    image,
    category,
    rating,
    tags,
  } = book;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card  bg-base-100 w-11/12 shadow border border-gray-200 py-5">
        <figure className="p-4 bg-gray-100 w-2/3 mx-auto">
          <img className="h-[166px]" src={image} alt="" />
        </figure>
        <div className="card-body">
          <div className="flex justify-center gap-12">
            {tags.map((tag) => (
              <button key={Math.random()}>{tag}</button>
            ))}
          </div>

          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>Book By : {author}</p>
          <div className=" border-t border-dashed border-gray-200"></div>
          <div className="card-actions justify-end">
            <div className="badge">{category}</div>
            <div className="badge">
              {rating} <Star className="w-4" />{" "}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
