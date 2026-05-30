import { useDispatch, useSelector } from "react-redux";
import { changeSearchTerm } from "../store";

const Search = () => {
  const dispatch = useDispatch();

  const searchTerm = useSelector((state) => {
    return state.commodity.searchTerm;
  });

  const handleChangeSearchTerm = (event) => {
    dispatch(changeSearchTerm(event.target.value));
  };

  return (
    <input
      value={searchTerm}
      onChange={handleChangeSearchTerm}
      placeholder="Search"
      className="outline-0 border rounded-md border-[#070707] px-3 py-1"
    />
  );
};

export default Search;
