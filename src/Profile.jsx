import { useState } from "react";

function Profile() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Profile Page</h2>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Details
      </button>
      {show && <p>This is the profile details section!</p>}
    </div>
  );
}

export default Profile;