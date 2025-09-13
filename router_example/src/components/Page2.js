import { Link } from "react-router-dom";

function Page2() {
  return (
    <div>
      <h2>This is Page2</h2>
      <Link to="/Page3">Go to Page3</Link>
    </div>
  );
}

export default Page2;
