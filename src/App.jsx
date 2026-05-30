import Form from "./components/Form";
import List from "./components/List";
import Search from "./components/Search";
import Value from "./components/Value";

const App = () => {
  return (
    <div className="flex flex-col items-center">
      <Form />
      <div className="flex justify-center gap-20 my-5">
        <Search />
        <Value />
      </div>
      <List />
    </div>
  );
};

export default App;
