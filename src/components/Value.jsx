import { useSelector } from "react-redux";

const Value = () => {
  const totalCost = useSelector(
    ({ commodity: { commodities, searchTerm } }) => {
      return commodities
        .filter((co) => {
          return co.name.toLowerCase().includes(searchTerm.toLowerCase());
        })
        .reduce((acc, c) => acc + c.cost, 0);
    },
  );

  return (
    <div className="px-5 py-2 bg-black text-[wheat] rounded-md">
      ${totalCost}
    </div>
  );
};

export default Value;
