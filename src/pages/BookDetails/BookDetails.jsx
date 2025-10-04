import { Star } from "lucide-react";
import React from "react";
import { Link, useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { id } = useParams();
  const booksId = parseInt(id);
  const data = useLoaderData();
  const books = data.find((book) => book.bookId === booksId);
  //   console.log(books);
  const {
    yearOfPublishing,
    bookId,
    bookName,
    author,
    image,
    publisher,
    rating,
    review,
    tags,
  } = books;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="flex flex-col md:flex-row w-full h-[732px] mx-auto mt-5 mb-5">
        <div className="ml-25">
          <img
            className="rounded-lg bg-[#1313130d] p-15 h-[728px]"
            src={image}
            alt=""
          />
        </div>

        <div className="ml-10 w-96">
          <h2 className="font-bold text-4xl">{bookName}</h2>
          <p className="mt-3 mb-3 font-semibold">Book By : {author}</p>

          <div className=" border-t  border-gray-200"></div>
          <p className="my-2 font-semibold">Faction</p>
          <div className=" border-t mb-3 border-gray-200"></div>

          <p className="my-3">
            <span className="font-bold">Review:</span> {review}
          </p>

          <div className="flex gap-5 mt-5">
            <p className="font-bold">Tag</p>
            {tags.map((tag) => (
              <button
                className="bg-[#23be0a0d] rounded px-2 text-[#23be0a]"
                key={Math.random()}
              >
                #{tag}
              </button>
            ))}
          </div>
          <div className=" border-t mt-4 border-gray-200"></div>

          <p className="font-semibold mt-4">
            YearOfPublishing:{" "}
            <span className="ml-10 font-bold">{yearOfPublishing}</span>
          </p>

          <p className="font-semibold mt-4">
            Publisher: <span className="ml-10 font-bold">{publisher}</span>
          </p>
          <p className="font-semibold mt-4">
            Rating: <span className="ml-10 font-bold">{rating}</span>{" "}
          </p>

          <div className="mt-5">
            <button className="btn btn-accent mt-2">Read</button>
            <button className="btn btn-info mt-2 ml-3">WishList</button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookDetails;
