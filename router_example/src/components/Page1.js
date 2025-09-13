import { Link } from "react-router-dom";

function Page1() {
  return (
    <div>
      <h2>This is Page1</h2>
      <Link to="/Page2">Go to Page2</Link>
    </div>
  );
}

export default Page1;
