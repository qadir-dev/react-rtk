import { useDispatch, useSelector } from "react-redux";
import { changeCost, changeName } from "../store/slices/formSlices";
import { addCommodity } from "../store";

const Form = () => {
  const dispatch = useDispatch();

  const name = useSelector((state) => {
    return state.form.name;
  });

  const cost = useSelector((state) => {
    return state.form.cost;
  });

  const handleChangeName = (event) => {
    dispatch(changeName(event.target.value));
  };

  const handleChangeCost = (event) => {
    dispatch(changeCost(parseInt(event.target.value) || 0));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(addCommodity({ name, cost }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-3 bg-black w-full p-5"
    >
      <input
        value={name}
        onChange={handleChangeName}
        className="outline-none border border-[wheat] rounded-md bg-white px-3"
      />
      <input
        type="number"
        min={0}
        value={cost}
        onChange={handleChangeCost}
        className="outline-none border border-[wheat] rounded-md bg-white px-3"
      />
      <button className="border-3 border-[wheat] rounded-md bg-white px-3">
        Add
      </button>
    </form>
  );
};

export default Form;
