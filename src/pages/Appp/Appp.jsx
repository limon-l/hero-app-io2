import { Link } from "react-router";

const Appp = ({ singleApp }) => {
  return (
    <Link to={`/appdetails/${singleApp.id}`}>
      <div className="rounded-lg p-4 shadow-lg hover:shadow-2xl transition duration-300">
        <img
          className="w-80 md:w-full h-48 md:h-[230px] object-cover rounded-lg mb-4"
          src={singleApp.image}
          alt={singleApp.title}
        />
        <h2 className="font-medium text-lg mb-4">
          {singleApp.title} : {singleApp.description}
        </h2>
        <div className="flex justify-between">
          <div className="flex gap-2 px-2.5 py-1.5 bg-gray-200 justify-center items-center rounded-lg">
            <img
              className="w-4 h-4"
              src="/src/assets/icon-downloads.png"
              alt=""
            />
            <p className="text-green-600">{singleApp.size}M</p>
          </div>
          <div className="flex gap-2 px-2.5 py-1.5 bg-orange-100 justify-center items-center rounded-lg">
            <img
              className="w-4 h-4"
              src="/src/assets/icon-ratings.png"
              alt=""
            />
            <p className="text-orange-600">{singleApp.ratingAvg}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Appp;
