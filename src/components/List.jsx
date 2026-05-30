import { useDispatch, useSelector } from "react-redux";
import { removeCommodity } from "../store";

const List = () => {
  const dispatch = useDispatch();

  const commodity = useSelector(
    ({ commodity: { commodities, searchTerm } }) => {
      return commodities.filter((co) => {
        return co.name.toLowerCase().includes(searchTerm.toLowerCase());
      });
    },
  );

  const handleDelete = (co) => {
    dispatch(removeCommodity(co.id));
  };

  return (
    <div className="flex justify-start w-full flex-wrap gap-5 px-7">
      {commodity.map((co) => {
        return (
          <div
            key={co.id}
            className="flex justify-between w-70 bg-black text-white rounded-md px-2 py-1"
          >
            <p className="wrap-break-word w-50">
              {co.name} - ${co.cost}
            </p>
            <button onClick={() => handleDelete(co)}>&times;</button>
          </div>
        );
      })}
    </div>
  );
};

export default List;
